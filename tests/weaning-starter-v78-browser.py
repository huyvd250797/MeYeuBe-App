from pathlib import Path
from playwright.sync_api import sync_playwright
import os
os.chdir(Path(__file__).resolve().parent.parent)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True)
 page.set_default_timeout(5000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content('<meta name="viewport" content="width=device-width,initial-scale=1"><div id="weaningLibrary"></div>')
 for css in ['tokens.css','legacy.css','weaning-library.css']:page.add_style_tag(content=Path('src/styles/'+css).read_text())
 page.evaluate('''()=>{window.crypto.randomUUID=()=> 'fixture-'+Math.random().toString(36).slice(2);window.store={birthDate:'2026-06-25',keep:'untouched',packingLists:[]};window.rev=0;window.saves=0;window.load=()=>({settings:structuredClone(store),careEvents:[]});window.today=()=> '2026-12-02';window.loadCloudConfig=()=>({anonKey:'key',target:'a'});window.mybDataClient={target:c=>c.target};window.mybSettingsRepository={pending:()=>false,get:async()=>({settings:structuredClone(store),expected:{other:rev}}),save:async(s,base,e)=>{if(e.other!==rev)throw Error('bad rev');store=structuredClone(s);rev++;saves++;return {settings:structuredClone(store),expected:{other:rev}}}};window.showPage=()=>{};window.showToast=()=>{};window.confirm=()=>true;}''')
 page.add_script_tag(content=Path('src/features/care/weaning-library.js').read_text());page.evaluate('mybWeaningLibrary.refresh()')
 page.locator('[data-wl=tab][data-id=recipes]').click();page.locator('[data-wl=starterImport]').click();page.wait_for_timeout(120);assert page.evaluate('store.weaningLibrary.recipes.length')==58;assert page.evaluate('saves')==1
 page.locator('[data-wl=starterPreview]').click();assert page.locator('.wlStarterDay').count()==30
 page.locator('#wlStarterConfirm').check();page.locator('[data-wl=starterApply]').click();assert '6 tháng' in page.locator('#wlStatus').inner_text();assert page.evaluate('saves')==1
 page.locator('#wlStarterStart').fill('2026-12-25');page.locator('#wlStarterStart').dispatch_event('change');assert '25/12/2026' in page.locator('.wlStarterDay').first.inner_text();page.locator('#wlStarterConfirm').check();page.locator('[data-wl=starterApply]').click();page.wait_for_timeout(150);assert page.evaluate('store.weaningLibrary.plans.length')==30;assert page.evaluate('saves')==2;assert page.evaluate('store.keep')=='untouched';assert page.locator('.wlMeal').count()>0;assert not errors,errors
 print('PASS browser import, 30-day preview, age guard, explicit apply, preserved existing settings');b.close()
