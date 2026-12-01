const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),{randomUUID}=require('node:crypto');
let store={packingLists:[{id:'list1',name:'Ăn dặm',date:'2026-12-01',memberId:'baby',archived:false,items:[{id:'it1',name:'Ghế ăn dặm',qty:1,prepared:0,unit:'món',group:'Ăn uống',icon:'🪑',priority:'high',link:'shop.example/ghe',price:800000,actual:750000,note:'Mẫu thử',needBuy:true,skipped:false}]}]},rev=0,target='familyA';
const fields=new Map();
function makeNode(id){return {id,value:'',innerHTML:'',textContent:'',classList:{contains:()=>false},addEventListener(){},querySelectorAll(){return []},querySelector(){return null},hasAttribute(){return false},scrollIntoView(){},options:[{text:'Bé'}],selectedIndex:0};}
function el(id){if(!fields.has(id))fields.set(id,makeNode(id));return fields.get(id)}
const window={addEventListener(){},showPage(){}};
const ctx={window,document:{getElementById:el,addEventListener(){}},crypto:{randomUUID},esc:s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;'),confirm:()=>true,load:()=>({hb:{members:[{id:'baby',name:'Bé'}]}}),today:()=> '2026-12-01',loadCloudConfig:()=>({anonKey:'key',target}),mybDataClient:{target:c=>c.target},mybSettingsRepository:{pending:()=>false,get:async()=>({settings:structuredClone(store),expected:{other:rev}}),save:async(next,base,expected)=>{assert.equal(expected.other,rev);store=structuredClone(next);rev++;return {settings:structuredClone(store),expected:{other:rev}}}},console,Set};
vm.createContext(ctx);vm.runInContext(fs.readFileSync('src/features/planning/packing.js','utf8'),ctx);const api=window.mybPacking;
(async()=>{
  await api.refresh();
  await api.action('select','list1');
  await api.action('itemEdit','it1');
  assert.match(el('packingLists').innerHTML,/toggleIconPicker/);
  assert.match(el('packingLists').innerHTML,/pkModalOverlay/);
  el('pkItemName').value='Ghế ăn dặm';
  el('pkQty').value='1';
  el('pkPrepared').value='0';
  el('pkItemState').value='buy';
  el('pkPrice').value='800000';
  el('pkActual').value='760000';
  el('pkUnit').value='món';
  el('pkGroup').value='Ăn uống';
  el('pkIcon').value='🪑';
  el('pkPriority').value='low';
  el('pkLink').value='https://example.com/ghe';
  el('pkItemNote').value='Đã đổi link';
  await api.action('itemSave','it1');
  const item=api.state()[0].items[0];
  assert.equal(item.priority,'low');
  assert.equal(item.link,'https://example.com/ghe');
  assert.equal(item.actual,760000);
  assert.equal(api.itemStatus(item),'buy');
  assert.match(el('packingLists').innerHTML,/itemDetail/);
  assert.match(el('packingLists').innerHTML,/itemDeleteAsk/);
  console.log('PASS priority, link and item modal fields persist');
  console.log('PASS render includes detail sheet/swipe/modal hooks');
  console.log('RESULT 2 PASS / 0 FAIL');
})().catch(e=>{console.error(e);process.exitCode=1});
