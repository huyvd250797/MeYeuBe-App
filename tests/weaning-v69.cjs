// V17.22.69 focused visual/behavior regression; no third-party dependencies.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const source=fs.readFileSync('app.js','utf8');
const m={exports:{}};
vm.runInNewContext(process.binding('natives')['internal/deps/acorn/acorn/dist/acorn'],{module:m,exports:m.exports});
const parsed=m.exports.parse(source,{ecmaVersion:'latest'});
function fn(name){const node=parsed.body.find(n=>n.type==='FunctionDeclaration'&&n.id.name===name);assert(node,'missing function '+name);return source.slice(node.start,node.end)}
const functions=['weanAmountValue','weanSetPrepared','weanStepPrepared','weanStepDiscarded','updateWeaningPreview','renderCareDynamicFields','syncCareDateTimeRowsForType','weaningTimerTarget','loadWeaningTimer','saveWeaningTimer','weanApplyTimerStart','startWeaningTimer','stopWeaningTimer','cancelWeaningTimer','openActiveWeaningForm','renderCareTimerState','getCareEventFromForm','babyStatusMeta','handleBabyStatusClick'];
const fields={},store=new Map(),notifications=[];
function field(id,val=''){const el={id,value:String(val),textContent:'',innerHTML:'',open:false,disabled:false,attributes:{},classList:{toggle(){},add(){},remove(){}},setAttribute(k,v){this.attributes[k]=v},addEventListener(){},querySelectorAll(){return []}};fields[id]=el;return el}
for(const [id,val] of Object.entries({cDate:'2026-12-25',cEndDate:'2026-12-25',cTimeFrom:'08:00',cTimeTo:'08:15',cNote:'',cAmount:'0',careEditIndex:'',cWeanDish:'Cháo bí đỏ',cWeanPrepared:'80',cWeanDiscarded:'20',cWeanConsumed:'',cWeanUnit:'g',cWeanMethod:'Kết hợp',cWeanMeal:'Sáng',cWeanReaction:'Bình thường',cWeanSymptoms:''}))field(id,val);
for(const id of ['careTimerBox','careDynamicFields','careEndTimeRow','careDurationRow','cDateLabel','cTimeFromLabel','weanAmountPreview','weanWasteUnit'])field(id);
const ctx={console,Date,JSON,Number,String,Math,Array,isFinite,WEAN_TIMER_KEY:'meYeuBeWeaningTimer_v1',localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)},window:{__careSelectedType:'weaning'},byId:id=>fields[id]||null,setValSafe:(id,v)=>{if(fields[id])fields[id].value=String(v)},smartNum:n=>String(n),normalizeCareInputType:x=>x,showToast:(msg)=>notifications.push(msg),load:()=>({careEvents:[]}),loadCloudConfig:()=>({url:'https://example.invalid',syncId:'family-A'}),mybDataClient:{target:c=>c.url+'|'+c.syncId},renderDashboard:()=>{},fmtHHMMSSDuration:()=> '00:00:01',fmtDurationVN:()=> '1 phút',localDateISO:d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-'),syncCareDurationPreview:()=>{},loadCareTimer:()=>null,selectCareType:v=>ctx.window.__careSelectedType=v,today:()=> '2026-12-25',dateTimeMs:(d,h)=>new Date(d+'T'+h+':00').getTime(),minutesBetweenDateTimes:(d1,t1,d2,t2)=>(new Date(d2+'T'+t2+':00')-new Date(d1+'T'+t1+':00'))/60000,confirm:()=>true,activeFeedTimer:()=>null,babyFeedElapsedSeconds:()=>null,latestCareEventByType:()=>null,openCareFormModal:()=>{},openActiveFeedForm:()=>{},editLatestActiveSleepFromDashboard:()=>{},renderCareTimerState:null};
vm.createContext(ctx);vm.runInContext(functions.map(fn).join('\n'),ctx);
for(const id of ['weanActualDisplay','weanActualLabel','weanCalcHelp','weanWasteLess','weanWasteMore','weanPreparedLess','weanPreparedMore','weanWastePresets'])field(id);
const wasteChips=[20,50,30,5].map(n=>({disabled:false,attributes:{},getAttribute:()=>String(n),setAttribute(k,v){this.attributes[k]=v}}));
fields.weanWastePresets.querySelectorAll=()=>wasteChips;
fields.cWeanPrepared.value='';fields.cWeanDiscarded.value='0';ctx.updateWeaningPreview();
assert.equal(fields.weanActualDisplay.value,'0 g');assert(fields.weanWasteMore.disabled);assert(wasteChips.every(x=>x.disabled));
ctx.weanSetPrepared(30);assert.equal(fields.weanActualDisplay.value,'30 g');assert(wasteChips[1].disabled);assert(!wasteChips[0].disabled);
fields.cWeanDiscarded.value='28';ctx.weanStepDiscarded(5);assert.equal(fields.cWeanDiscarded.value,'30');assert.equal(fields.weanActualDisplay.value,'0 g');assert(fields.weanWasteMore.disabled);
fields.cWeanPrepared.value='80';fields.cWeanDiscarded.value='20';
// 80 served, 20 discarded = 60 consumed.
ctx.updateWeaningPreview();assert.equal(fields.cWeanConsumed.value,'60');assert.equal(fields.weanWasteUnit.textContent,'g');assert.equal(fields.weanActualDisplay.value,'60 g');assert.equal(wasteChips[0].attributes['aria-pressed'],'true');
let ev=ctx.getCareEventFromForm({});assert(ev);assert.equal(ev.amount,60);assert.equal(ev.extra.discarded,20);assert.equal(ev.extra.prepared,80);assert.equal(ev.timeTo,'08:15');assert.equal(ev.endDate,'2026-12-25');assert.deepEqual(Array.from(ev.extra.ingredients),[]);
// No discarded amount => all served consumed; changes in the unit carry through.
fields.cWeanDiscarded.value='0';fields.cWeanUnit.value='ml';ctx.updateWeaningPreview();assert.equal(fields.cWeanConsumed.value,'80');assert.equal(fields.weanWasteUnit.textContent,'ml');assert.equal(fields.weanActualDisplay.value,'80 ml');assert.equal(fields.weanActualLabel.textContent,'Số ml bé ăn thực tế');
ev=ctx.getCareEventFromForm({});assert.equal(ev.amount,80);assert.equal(ev.unit,'ml');
// Discarded amount exceeding served cannot save.
fields.cWeanDiscarded.value='85';ctx.updateWeaningPreview();assert.equal(fields.cWeanConsumed.value,'');assert.equal(fields.weanActualDisplay.value,'— ml');assert.equal(fields.weanAmountPreview.hidden,false);assert.equal(ctx.getCareEventFromForm({}),null);
fields.cWeanDiscarded.value='20';fields.cWeanUnit.value='g';ctx.updateWeaningPreview();
// Visible form must use date/time from/to and compact optional details.
ctx.syncCareDateTimeRowsForType('weaning');assert.notEqual(fields.cDateLabel.textContent,'Ngày *');
ctx.renderCareDynamicFields('weaning',{});
const html=fields.careDynamicFields.innerHTML;
for(const required of ['cWeanDiscarded','cWeanPrepared','cWeanConsumed','weanPresets','weanOptional','<details','Bé bỏ bao nhiêu'])assert(html.includes(required),required+' missing');
assert(html.includes('milkSourcePanel weanCalcPanel')&&html.includes('ĂN DẶM / TỰ TÍNH')&&html.includes('TỰ ĐỘNG'));assert(html.includes('weanWastePresets')&&html.includes('weanActualDisplay'));assert(!/milkBagPicker|milkSourceList|milkProgressBox|Thêm túi sữa/.test(html));
// V17.22.77 intentionally restores ingredient input in optional details for library integration.
assert(html.includes('cWeanIngredients')&&html.indexOf('cWeanIngredients')>html.indexOf('weanOptional'));
field('cWeanIngredients','Gạo, Bí đỏ, Gạo');field('cWeanRecipeId','r4');field('cWeanPlanId','plan1');
ev=ctx.getCareEventFromForm({});assert.deepEqual(Array.from(ev.extra.ingredients),['Gạo','Bí đỏ']);assert.equal(ev.extra.menuPlanId,'plan1');ctx.window.__careFormIsCopy=true;assert.equal(ctx.getCareEventFromForm({}).extra.menuPlanId,'');ctx.window.__careFormIsCopy=false;
assert(!html.includes('cWeanConsumed" type="number"'),'consumed should be readonly');
// Start/stop timer remains local and shows orange eating status; no implicit care write.
ctx.startWeaningTimer();assert(ctx.loadWeaningTimer());assert.equal(ctx.babyStatusMeta({}).cls,'bcStatusEating');
assert(fields.careTimerBox.innerHTML.includes('Đang ăn'));
ctx.stopWeaningTimer();assert.equal(ctx.loadWeaningTimer(),null);assert.equal(ctx.babyStatusMeta({}).cls,'bcStatusAwake');assert(fields.cTimeTo.value);
// Validate new and legacy persisted events via production care service.
const serviceSrc=fs.readFileSync('src/features/care/service.js','utf8');
const world={window:{},mybCareRepository:{}};vm.createContext(world);vm.runInContext(serviceSrc,world);
const row={id:'test-meal',type:'weaning',date:'2026-12-25',amount:60,unit:'g',extra:{dish:'Cháo bí đỏ',prepared:80,discarded:20,ingredients:[],method:'Kết hợp',reaction:'Bình thường'}};
world.window.mybCareService.validate(row);
world.window.mybCareService.validate({...row,extra:{...row.extra,discarded:undefined}}); // old data
assert.throws(()=>world.window.mybCareService.validate({...row,extra:{...row.extra,discarded:95}}));
const css=fs.readFileSync('src/styles/weaning-v69.css','utf8');assert(css.includes('#careFormCard .weanForm .weanCalcPanel'));assert(css.includes('weanAmountPreview[hidden]'));
assert(fs.readFileSync('index.html','utf8').includes('weaning-v69.css?v='+JSON.parse(fs.readFileSync('build.json','utf8')).build));assert(fs.readFileSync('sw.js','utf8').includes('weaning-v69.css'));
console.log('PASS V17.22.69: independent calculation panel, no milk picker, disabled waste presets, clamp, unit display, validation, timer, data and cache.');
