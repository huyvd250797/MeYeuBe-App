from playwright.sync_api import sync_playwright
from pathlib import Path
import re, json
root=Path(__file__).resolve().parent.parent
html=(root/'index.html').read_text()
section=re.search(r'<section id="milestoneTimeline"[\s\S]*?</section>',html).group(0).replace('class="page hidden"','class="page"',1)
styles='\n'.join((root/p).read_text() for p in re.findall(r'<link rel="stylesheet" href="\./([^"?]+)',html))
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':390,'height':844},device_scale_factor=1,is_mobile=True,has_touch=True)
 page.set_default_timeout(5000); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content('<meta name="viewport" content="width=device-width,initial-scale=1"><main>'+section+'</main><select id="pdCategory"></select><div id="pdFormTitle"></div>')
 page.add_style_tag(content=styles)
 page.evaluate('''() => {document.documentElement.dataset.theme='dark';window.byId=id=>document.getElementById(id);window.today=()=> '2026-12-27';window.esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));window.db={hb:{members:[]},diaryTypes:[],milestones:[{id:'p',title:'Tròn 6 tháng',category:'age',date:'2026-12-25',photos:['data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jf2sAAAAASUVORK5CYII=']},{id:'f',title:'Kỷ lục bú nhiều nhất: 160ml',category:'feed',date:'2026-12-22',time:'23:15',auto:true},{id:'old',title:'Tròn 5 tháng',category:'age',date:'2026-11-25'},{id:'broken',title:'Bé biết lẫy',category:'manual',date:'2026-11-24',photos:['data:image/jpeg;base64,AA==']}]};window.load=()=>db;window.showPage=id=>window.lastPage=id;window.openMilestoneDetail=id=>window.opened=id;window.editMilestoneFromDetail=()=>{};window.renderMilestoneDetail=()=>{};window.setValSafe=(id,v)=>{if(byId(id))byId(id).value=v};window.milestoneById=(d,id)=>d.milestones.find(r=>r.id===id);window.milestoneCategoryLabel=x=>x;window.mybUI={action:()=>({run(){}})};window.mybDataClient={target:()=> 'family',invalidateReads(){}};window.loadCloudConfig=()=>({});window.mybPlanningRepository={pending:()=>false,query:async q=>({items:db.milestones.filter(x=>!x.auto&&(!q.category||q.category===x.category)&&(!q.from||x.date>=q.from)&&(!q.to||x.date<=q.to)),revision:'1',hasMore:false})};}''')
 for f in ['src/features/planning/ui.js','src/features/planning/development.js']:page.add_script_tag(content=(root/f).read_text())
 page.evaluate("showPage('milestoneTimeline')")
 page.locator('.dmMemoryCard').first.wait_for();assert page.locator('.dmMemoryCard').count()==4
 assert page.locator('.dmMonthLabel').all_text_contents()==['📅 Tháng 12/2026','📅 Tháng 11/2026']
 page.locator('.dmMemoryCard').nth(1).click();assert page.evaluate('opened')=='f'
 page.locator('.dmMemoryCard').first.click();assert page.evaluate('opened')=='p'
 page.locator('.dmMemoryCard').last.scroll_into_view_if_needed();page.wait_for_function("document.querySelector('.dmMemoryCard:last-child img').hidden")
 assert page.locator('.dmMemoryCard').last.locator('.dmMemoryArt').inner_text()=='🤸'
 page.evaluate('window.scrollTo(0,0)')
 assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
 page.screenshot(path='/tmp/myb83-dark.png')
 page.evaluate("document.documentElement.dataset.theme='light'")
 assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
 page.screenshot(path='/tmp/myb83-light.png')
 page.locator('#milestoneFilterCategory').select_option('feed');page.wait_for_function("document.querySelectorAll('.dmMemoryCard').length===1")
 page.get_by_role('button',name='Hoạt động',exact=True).click();assert not page.locator('#devLegacyTimeline').is_visible()
 page.evaluate("showPage('milestoneTimeline')");page.wait_for_function("document.querySelectorAll('.dmMemoryCard').length===4")
 assert not errors,errors
 print('PASS Chromium: real markup and stylesheet, month grouping, card click, broken image fallback, 390px dark/light, filter and re-entry (mock repository).')
 b.close()
