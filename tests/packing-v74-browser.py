from playwright.sync_api import sync_playwright
from pathlib import Path
import os
os.chdir(Path(__file__).resolve().parent.parent)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/lib/chromium/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,device_scale_factor=2)
 page.set_content('<html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>html{--myb-full-height:100dvh}body{margin:0;background:#141c28;color:white;--card:#141c28;--text:white;--brand:#e58ba8;--muted:#aab4c0;--border:#434a55}#packingLists{min-height:1600px}.bottomNav{position:fixed;height:60px;width:360px;background:#343434}</style></head><body><div id="packingLists"></div><nav class="bottomNav">Nav</nav></body></html>')
 page.add_style_tag(content=Path('src/styles/packing.css').read_text());page.add_style_tag(content=Path('src/styles/viewport.css').read_text());page.add_script_tag(content=Path('src/ui/viewport-core.js').read_text())
 page.evaluate('''()=>{crypto.randomUUID=()=>"fixture-"+Math.random();window.esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');window.showPage=()=>{};window.load=()=>({hb:{members:[]}});window.today=()=> '2026-12-01';window.loadCloudConfig=()=>({anonKey:'key',target:'a'});window.mybDataClient={target:c=>c.target};window.mybSettingsRepository={pending:()=>false,get:async()=>({settings:{packingLists:[{id:'l',name:'Ăn dặm',kind:'weaning',items:[{id:'i',name:'Bát ăn dặm',qty:2,prepared:1,group:'Ăn uống',price:100000,actual:174084}]}]},expected:{}}),save:async(s)=>({settings:s,expected:{}})};}''')
 page.add_script_tag(content=Path('src/features/planning/packing.js').read_text());page.evaluate('async()=>{await mybPacking.refresh();await mybPacking.action("select","l")}')
 manage=page.locator('[data-pk-popup=manage]');export=page.locator('[data-pk-popup=export]');panel=page.locator('#pkManagePanel')
 manage.click();assert panel.is_visible();manage.click();assert not panel.is_visible();manage.click();page.locator('.pkHeader h2').click();assert not panel.is_visible();manage.click();export.click();assert not panel.is_visible() and page.locator('#pkExportPanel').is_visible()
 with page.expect_download() as d: page.get_by_role('button',name='Excel (.xlsx)').click()
 assert d.value.suggested_filename.endswith('.xlsx');export.click()
 with page.expect_download() as d: page.get_by_role('button',name='CSV (.csv)').click()
 assert d.value.suggested_filename.endswith('.csv');print('PASS browser menu outside/toggle and Excel download')
 page.evaluate('window.scrollTo(0,400)');page.wait_for_timeout(150)
 def bottom(): return page.locator('.bottomNav').bounding_box()['y']+page.locator('.bottomNav').bounding_box()['height']
 assert abs(bottom()-844)<2, bottom()
 page.evaluate('mybPacking.action("itemNew")');assert page.locator('.bottomNav').evaluate('(e)=>getComputedStyle(e).visibility')=='hidden';page.locator('#pkItemName').fill('Bình');page.locator('#pkItemName').focus();page.set_viewport_size({'width':390,'height':500});page.wait_for_timeout(100);page.evaluate('mybPacking.action("closeItemModal")');page.set_viewport_size({'width':390,'height':844});page.wait_for_timeout(700);assert abs(bottom()-844)<2,bottom();print('PASS browser viewport resize + modal close navigation anchored to bottom')
 page.evaluate('mybPacking.action("itemEdit","i")');page.locator('#pkActual').fill('100000');page.locator('#pkActual').focus();page.set_viewport_size({'width':390,'height':500});page.wait_for_timeout(120);page.get_by_role('button',name='Lưu',exact=True).click();page.set_viewport_size({'width':390,'height':844});page.wait_for_timeout(700);assert abs(bottom()-844)<2,bottom();assert page.evaluate('mybPacking.state()[0].items[0].actual')==100000;print('PASS browser save after simulated keyboard resize and currency persistence')
 b.close()
