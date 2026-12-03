from playwright.sync_api import sync_playwright
from pathlib import Path
import json
root=Path(__file__).resolve().parent.parent
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':390,'height':844}); page.set_default_timeout(4000); page.on('pageerror',lambda err: print('PAGE ERROR',err,flush=True))
 page.set_content('<section id="milestoneTimeline"><div id="devMilestoneRoot"></div><div id="devLegacyTimeline" hidden></div></section><div id="devMilestoneOverlay"></div><div id="msDetailMeta"></div>')
 page.add_style_tag(content=(root/'src/styles/development.css').read_text())
 page.evaluate("""() => {
 window.db={hb:{members:[{_dbId:'A',rel:'Con',name:'Bé A',dob:'2026-06-25'},{_dbId:'B',rel:'Con',name:'Bé B',dob:'2025-06-01'}]},_planningMilestones:[{id:'legacy',title:'Kỷ niệm cũ',date:'2026-07-01'}]};
 window.load=()=>db;window.today=()=> '2026-12-03';window.showPage=()=>{};window.render=()=>{};window.renderMilestoneDetail=()=>{};window.editMilestoneFromDetail=()=>{};window.openMilestoneDetail=id=>{window.__milestoneDetailId=id};window.closeMilestoneDetail=()=>{};
 window.mybDataClient={target:()=> 'family'};window.loadCloudConfig=()=>({});window.mybPlanningUi={refreshRealtime:()=>Promise.resolve(),hasDraft:()=>false,refresh:()=>Promise.resolve()};
 window.mybUI={overlays:{open:id=>document.getElementById(id).classList.add('show'),close:id=>document.getElementById(id).classList.remove('show')}};
 window.mybPlanningRepository={pending:()=>false};window.mybPlanningService={save:async(k,r,before)=>{if(window.fail)throw Error('CONFLICT: dữ liệu đã thay đổi');const i=db._planningMilestones.findIndex(x=>x.id===r.id);const row={...r,_dbId:r.id,_etag:'v2',updatedAt:new Date().toISOString()};if(i>=0)db._planningMilestones[i]=row;else db._planningMilestones.push(row);db.milestones=db._planningMilestones.slice();return {item:row,sourceId:r.id}}};
 window.confirm=()=>true;let seq=0; if(!crypto.randomUUID)crypto.randomUUID=()=> '00000000-0000-4000-8000-'+String(++seq).padStart(12,'0');
 }""")
 page.add_script_tag(content=(root/'src/features/planning/development.js').read_text())
 page.evaluate("showPage('milestoneTimeline')")
 page.get_by_role('button',name='Kỹ năng',exact=True).click()
 page.locator('#dmAge').select_option('6')
 page.locator('[data-dev=skill][data-id=cdc-6-roll]').click()
 page.get_by_role('button',name='＋ Ghi nhận').click()
 page.locator('#dmState').select_option('learning')
 page.locator('#dmDate').fill('2026-12-01')
 page.locator('#dmTime').fill('09:15')
 page.locator('#dmReview').fill('2026-12-03')
 page.locator('#dmNote').fill('Bé đang tập lẫy')
 page.evaluate('window.fail=true')
 page.get_by_role('button',name='Lưu',exact=True).click()
 page.wait_for_function("document.getElementById('dmFormStatus').textContent.includes('CONFLICT')")
 assert page.locator('#dmNote').input_value()=='Bé đang tập lẫy'
 page.evaluate('window.fail=false')
 page.get_by_role('button',name='Lưu',exact=True).click()
 page.locator('#devMilestoneOverlay').wait_for(state='hidden')
 assert page.evaluate("db._planningMilestones.length")==2
 assert page.evaluate("db._planningMilestones[1]._memberId")=='A'
 page.locator('[data-dev=skill][data-id=cdc-6-roll]').click()
 assert page.get_by_text('Đang tập',exact=True).count()>=1
 page.get_by_role('button',name='＋ Ghi nhận').click()
 page.locator('#dmState').select_option('done')
 page.locator('#dmDate').fill('2026-12-03')
 page.locator('#dmTime').fill('10:15')
 page.get_by_role('button',name='Lưu',exact=True).click()
 page.locator('#devMilestoneOverlay').wait_for(state='hidden')
 assert page.evaluate("db._planningMilestones.length")==3
 assert page.evaluate("mybDevelopment.summary(db,'A').done")==1
 page.locator('#dmMember').select_option('B')
 assert page.evaluate("mybDevelopment.summary(db,'B').done")==0
 page.get_by_role('button',name='Hành trình',exact=True).click()
 assert page.locator('#devLegacyTimeline').is_visible() or page.locator('#devLegacyTimeline').get_attribute('hidden') is None
 assert page.evaluate("db._planningMilestones[0].title")=='Kỷ niệm cũ'
 print('PASS Chromium: skill selection, fullscreen form, conflict preserves draft, repeated observations, child isolation, timeline preservation (mock writer).')
 b.close()
