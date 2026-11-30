'use strict';
// Zero-dependency focused tests for V17.22.65; uses the original production functions.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const native=process.binding('natives')['internal/deps/acorn/acorn/dist/acorn'];
const acornModule={exports:{}};
new Function('module','exports',native)(acornModule,acornModule.exports);
const acorn=acornModule.exports;
const context=vm.createContext({console, Date, Math, Number, String, Array, Object, isFinite, JSON});
function loadFunctions(filename,names){
  const source=fs.readFileSync(filename,'utf8');
  const ast=acorn.parse(source,{ecmaVersion:'latest',sourceType:'script',allowReturnOutsideFunction:true});
  for(const name of names){const decl=ast.body.find(x=>x.type==='FunctionDeclaration'&&x.id.name===name);
    assert.ok(decl,`${filename}: function ${name} exists`);
    vm.runInContext(source.slice(decl.start,decl.end),context,{filename});
  }
}
const dom={};
function setFields(fields){Object.keys(dom).forEach(x=>delete dom[x]);for(const [k,v] of Object.entries(fields))dom[k]={value:String(v)};}
const toast=[];
Object.assign(context,{
  window:{__careSelectedType:'weaning'},
  byId:id=>dom[id]||null,
  normalizeCareInputType:t=>t,
  showToast:s=>toast.push(s),
  smartNum:(n)=>String(Number(n)),
  milkIsAvailable:()=>false,
  careGoalDef:()=>({defaultMode:'count'}),
  goalUnitFor:()=> 'bữa',
  currentMap:{},
  careTypeMeta:(type)=>({icon:'🥣',label:type}),
});
loadFunctions('app.js',['getCareEventFromForm','weaningDaySummary','weaningAmountText','careEventText']);
loadFunctions('src/features/care/model.js',['careSummaryForDate']);
loadFunctions('src/features/dashboard/model.js',['dashboardGoalStatus']);
const base={cDate:'2026-11-30',cEndDate:'2026-11-30',cTimeFrom:'11:30',cTimeTo:'',cNote:'Bé ăn tự nguyện',cWeanDish:'Cháo bí đỏ',cWeanMeal:'Trưa',cWeanMethod:'Kết hợp',cWeanUnit:'g',cWeanPrepared:'60',cWeanConsumed:'45',cWeanIngredients:'Bí đỏ, gạo',cWeanReaction:'Thích',cWeanSymptoms:''};
function record(fields={}){setFields({...base,...fields});return context.getCareEventFromForm({careEvents:[],milkInventory:[]});}
let ev=record();
assert.equal(ev.type,'weaning');assert.equal(ev.date,'2026-11-30');
assert.equal(ev.amount,45);assert.equal(ev.unit,'g');assert.equal(ev.extra.prepared,60);assert.equal(ev.extra.leftover,15);
assert.equal(ev.extra.dish,'Cháo bí đỏ');assert.equal(ev.extra.meal,'Trưa');assert.equal(ev.extra.method,'Kết hợp');
assert.equal(Array.from(ev.extra.ingredients).join(','),'Bí đỏ,gạo');
assert.equal(ev.extra.reaction,'Thích');assert.match(context.careEventText(ev),/Cháo bí đỏ/);
assert.equal(record({cWeanConsumed:'65'}),null);assert.match(toast.pop(),/không hợp lệ/);
assert.equal(record({cWeanDish:'   '}),null);assert.match(toast.pop(),/tên món/);
assert.equal(record({cWeanPrepared:'0'}),null);
assert.equal(record({cWeanConsumed:'0'}).amount,0);
assert.equal(record({cWeanUnit:'ml',cWeanPrepared:'100',cWeanConsumed:'70'}).unit,'ml');
const another=record({cWeanDish:'Cháo táo',cWeanUnit:'ml',cWeanPrepared:'100',cWeanConsumed:'70',cWeanReaction:'Bình thường'});
const next=record({cDate:'2026-12-01'});
const db={careEvents:[ev,another,next],milkInventory:[]};
let sum=context.weaningDaySummary(db,'2026-11-30');
assert.equal(sum.count,2);assert.equal(sum.consumed.g,45);assert.equal(sum.consumed.ml,70);
assert.equal(sum.leftover.g,15);assert.equal(sum.leftover.ml,30);
assert.equal(sum.liked,1);
assert.equal(context.weaningAmountText(sum.consumed),'45 g · 70 ml');
assert.equal(context.careSummaryForDate(db,'2026-11-30').weaningCount,2);
assert.equal(context.careSummaryForDate(db,'2026-11-30').weaningG,45);
assert.equal(context.careSummaryForDate(db,'2026-11-30').weaningMl,70);
assert.equal(context.careSummaryForDate(db,'2026-12-01').weaningCount,1);
const active=context.dashboardGoalStatus({careGoals:{weaning:{enabled:true,target:3,mode:'count'}}},'weaning',{weaningCount:2});
assert.equal(active.current,2);assert.equal(active.target,3);assert.equal(active.done,false);
assert.equal(context.dashboardGoalStatus({careGoals:{weaning:{enabled:false,target:3}}},'weaning',{weaningCount:2}),null);
// Updated and deleted rows must update totals immediately.
ev.amount=30;sum=context.weaningDaySummary(db,'2026-11-30');assert.equal(sum.consumed.g,30);assert.equal(sum.leftover.g,30);
db.careEvents.splice(0,1);sum=context.weaningDaySummary(db,'2026-11-30');assert.equal(sum.count,1);assert.equal(sum.consumed.g,0);
const svcContext={window:{}};vm.runInNewContext(fs.readFileSync('src/features/care/service.js','utf8'),svcContext,{filename:'service.js'});
const validate=svcContext.window.mybCareService.validate;
const valid={...ev,id:'EV-WEAN',amount:30,extra:{...ev.extra,prepared:60}};
assert.equal(validate(valid).type,'weaning');
assert.throws(()=>validate({...valid,amount:70}),/không hợp lệ/);
assert.throws(()=>validate({...valid,unit:'kg'}),/không hợp lệ/);
assert.throws(()=>validate({...valid,extra:{...valid.extra,dish:''}}),/không hợp lệ/);
console.log('Weaning V17.22.65 focused regression: PASS (save payload, input validation, g/ml isolation, daily summary, goal, edit/delete, service validation).');
