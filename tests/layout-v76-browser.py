from pathlib import Path
from playwright.sync_api import sync_playwright
import os
os.chdir(Path(__file__).resolve().parent.parent)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True)
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content('<meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0;--card:#182432;--text:white;--brand:#e88da8;--line:#555;--muted:#aaa;color:white;background:#111;}</style><div id="packingLists"></div>')
 for css in ['legacy.css','packing.css','dashboard-polish.css']:page.add_style_tag(content=Path('src/styles/'+css).read_text())
 page.evaluate('''()=>{window.esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');window.showPage=()=>{};window.load=()=>({hb:{members:[]}});window.today=()=> '2026-12-01';window.loadCloudConfig=()=>({anonKey:'key',target:'a'});window.mybDataClient={target:c=>c.target};window.saves=0;window.mybSettingsRepository={pending:()=>false,get:async()=>({settings:{packingLists:[{id:'l',name:'Ăn dặm',kind:'weaning',items:['a','b','c','d'].map(id=>({id,name:id,qty:1,prepared:0,group:'Ăn uống',icon:'🥣'}))}]},expected:{}}),save:async(s)=>{saves++;return {settings:s,expected:{}}}}}''')
 for file in ['src/ui/sortable-v76.js','src/features/planning/packing.js']:page.add_script_tag(content=Path(file).read_text())
 page.evaluate('async()=>{await mybPacking.refresh();await mybPacking.action("select","l")}')
 def drag(source,target):
  source.scroll_into_view_if_needed();r=source.bounding_box();t=target.bounding_box();x=r['x']+r['width']/2;y=r['y']+r['height']/2
  page.mouse.move(x,y);page.mouse.down();page.wait_for_timeout(350);assert page.locator('.mybSortGhost').count()==1,(r,t,errors,page.evaluate('document.elementFromPoint('+str(x)+','+str(y)+')?.outerHTML.slice(0,200)'))
  page.mouse.move(t['x']+t['width']/2,t['y']+t['height']*.8,steps=10);page.wait_for_timeout(70)
  return page.evaluate('document.getAnimations().some(a=>a.id==="mybSort")')
 assert drag(page.locator('[data-item=a] .pkDragHandle'),page.locator('.pkSwipeWrap[data-item=c]'))
 assert page.evaluate('saves')==0
 page.mouse.up();page.wait_for_timeout(250);assert page.evaluate('mybPacking.state()[0].items.map(i=>i.id)')==['b','c','a','d'],(page.evaluate('mybPacking.state()[0].items.map(i=>i.id)'),errors);assert page.evaluate('saves')==1
 print('PASS packing ghost, displacement FLIP animation, single persistence on drop')
 # independent dashboard editor fixture uses actual form reader and renderer adapter, with sample care HTML
 page.set_content('<meta name="viewport" content="width=device-width,initial-scale=1"><div id="dashboardConfig"><div id="cfgCareMetricsList"></div><div id="cfgCareLivePreview"></div><div id="cfgModuleList"></div><div id="cfg76Status"></div></div>')
 page.add_style_tag(content=Path('src/styles/dashboard-polish.css').read_text());page.add_script_tag(content=Path('src/ui/sortable-v76.js').read_text())
 page.evaluate('''()=>{window.byId=id=>document.getElementById(id);window.esc=s=>String(s);window.load=()=>({settings:{}});window.CARE_METRIC_DEFS=['feed','sleep','diaper','pee','poop','pump'].map(id=>({id,label:id,icon:'🍼'}));window.DEFAULT_DASH_ORDER=['a','b','c'];window.DASHBOARD_REQUIRED=['a'];window.BOTTOM_NAV_OPTIONS=[];window.defaultCareMetrics=()=>CARE_METRIC_DEFS.map(x=>({id:x.id,visible:true}));window.careMetricDef=id=>CARE_METRIC_DEFS.find(x=>x.id===id);window.dashModuleDef=id=>({id,label:id,icon:'★',required:id==='a'});window.defaultCareGoals=()=>({});window.normalizeSmartAlertConfig=()=>({rules:{}});window.getDashboardConfig=()=>({careMetrics:defaultCareMetrics(),featuredCareMetric:null,modules:DEFAULT_DASH_ORDER.map(id=>({id,visible:true})),moduleTitles:{}});window.renderDashboardConfig=()=>{};window.goTab=()=>{};window.mybDashboardCarePreview=(db,cfg)=>'<div class="babyDashCommand"><div class="bcTodayGrid">'+cfg.careMetrics.filter(x=>x.visible).map(x=>'<div data-preview-metric="'+x.id+'" class="bcMetric"><div class="ico">🍼</div><div class="val">1</div></div>').join('')+'</div></div>';window.saves=0;window.saveDashboardConfig=()=>{saves++;window.saved=readDashboardConfigFromForm()};}''')
 app=Path('app.js').read_text();page.add_script_tag(content=app[app.index('function toggleFeaturedCareMetric('):app.index('function saveDashboardConfig(){')]);page.add_script_tag(content=Path('src/ui/dashboard-config-v76.js').read_text());page.evaluate('renderDashboardConfig()')
 assert page.locator('#cfgCareMetricsList').evaluate('(e)=>getComputedStyle(e).gridTemplateColumns.split(" ").length')==3
 drag(page.locator('[data-care-metric=feed] .cfg76Handle'),page.locator('[data-care-metric=diaper]'));page.mouse.up();page.wait_for_timeout(250)
 order=page.evaluate('readDashboardConfigFromForm().careMetrics.map(x=>x.id)');assert order==['sleep','diaper','feed','pee','poop','pump'],order
 assert page.evaluate('saves')==0;assert page.locator('#cfgCareLivePreview [data-preview-metric]').evaluate_all('(a)=>a.map(x=>x.dataset.previewMetric)')==order
 page.evaluate('saveDashboardConfig()');assert page.evaluate('saved.careMetrics.map(x=>x.id)')==order
 page.evaluate('resetCareMetricConfig()');assert page.evaluate('saves')==1
 print('PASS dashboard 3-column drag, preview follows draft, save only on explicit command, reset stays draft')
 assert not errors,errors
 b.close()
