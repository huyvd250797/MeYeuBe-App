const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
// Execute the production dashboard renderer with its dependencies stubbed.
let html='',renderer,summaryCalls=0;const window={mybDevelopment:{dashboard(){summaryCalls++;return 'Đã đạt Đang tập Đạt tháng này'}},mybSeasonal:{paintHero(){}}};
const nodes={dashboard:{set innerHTML(v){html=v},get innerHTML(){return html}}};
const ctx={window,mybUI:{define(n,o){renderer=o.render},render(n,...args){return renderer(...args)}},getDashboardConfig:()=>({modules:[{id:'milestones'}],moduleTitles:{}}),DASHBOARD_REQUIRED:[],pregnancyAge:()=>null,pregnancyAgeAt:()=>null,today:()=> '2026-12-03',byId:id=>nodes[id]||null,upcomingAppointment:()=>null,careSummaryForDate:()=>({}),syncNotificationHistory(){},evaluateSmartAlerts:()=>[],sortedCareEvents:()=>[],syncStreakWidget(){},syncVNClock(){},renderBottomNav(){},daysBetween:(a,b)=>(Date.parse(b)-Date.parse(a))/86400000,fmtDate:s=>s.split('-').reverse().join('/'),esc:s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')};
vm.createContext(ctx);vm.runInContext(fs.readFileSync('src/ui/components/dashboard.js','utf8'),ctx);
const render=(items,extra={})=>{window.renderDashboard({settings:{},milestones:items,...extra});return html};
const achieved={id:'m1',title:'Tròn 5 tháng',date:'2026-11-25',icon:'🎂'};
const learning={id:'m2',title:'Đang luyện lẫy',date:'2026-12-03',developmentSkillId:'cdc-6-roll',developmentState:'learning'};
let h=render([achieved,learning]);assert.match(h,/Tròn 5 tháng/);assert.match(h,/25\/11\/2026/);assert.match(h,/Xem tất cả/);assert.match(h,/goTab\('milestoneTimeline'\)/);assert.match(h,/openMilestoneDetail\('m1'\)/);assert.doesNotMatch(h,/Đã đạt|Đang tập|Đạt tháng này|Đang luyện lẫy|dmStats|dmMuted/);assert.equal(summaryCalls,0);console.log('PASS compact result and navigation; no development summary or unfinished observation');
h=render([{...learning,developmentState:'done',title:'Bé biết lẫy'},achieved]);assert.match(h,/Bé biết lẫy/);assert.doesNotMatch(h,/Tròn 5 tháng|dmStats/);console.log('PASS newest achieved skill is shown');
h=render([learning]);assert.match(h,/Chưa có cột mốc nào/);assert.match(h,/Xem tất cả/);assert.doesNotMatch(h,/dmStats|Đang luyện lẫy/);console.log('PASS empty state and entry point retained');
assert.doesNotMatch(render([achieved],{_dashboardExtrasPending:true}),/Hành trình lớn khôn|Tròn 5 tháng/);console.log('PASS loading state unchanged');
