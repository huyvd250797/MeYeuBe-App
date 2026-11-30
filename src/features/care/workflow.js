/* V17.19.0 Care Workflow. Current-form state and navigation own no business balances.
   Existing typed SQL operations remain the authority for OCC, stock and Undo. */
(function(w){'use strict';
 var active=null,suspend=0,verifying=false,retryId='',navigation=0,queuedOrigin=null;
 function el(id){return document.getElementById(id)}
 function clone(x){return x==null?x:JSON.parse(JSON.stringify(x))}
 function target(){return mybDataClient.target(loadCloudConfig())}
 function val(id){return el(id)?el(id).value:''}
 function kind(){return normalizeCareInputType(w.__careSelectedType||'feed')}
 function busy(){return verifying||mybCareUi.isBusy()||mybCareRepository.isBusy()}
 function say(text){showToast(text,'warn')}
 function button(text,fn){var b=document.createElement('button');b.type='button';b.className='secondary';b.textContent=text;b.onclick=fn;return b}
 function panel(id,host){var node=el(id);if(!node){node=document.createElement('section');node.id=id;node.className='cwPanel';node.setAttribute('aria-label','Trạng thái ghi nhận chăm sóc');host.appendChild(node)}return node}
 function origin(){var page=document.querySelector('.page:not(.hidden)'),scroll=[];document.querySelectorAll('[id]').forEach(function(n){if(n.scrollTop)scroll.push({id:n.id,top:n.scrollTop,left:n.scrollLeft})});return {page:page&&page.id||'careTimeline',x:w.scrollX||0,y:w.scrollY||0,scroll:scroll,detail:clone(w.__careFormReturnContext)||(el('careDetailOverlay')&&el('careDetailOverlay').classList.contains('show')&&el('careDetailDateSelect')?{type:w.__careStatsSelectedType||'milk',date:val('careDetailDateSelect')}:null),detailScroll:(document.querySelector('#careDetailOverlay .careDetailScroll')||{}).scrollTop||0,filters:['careFilterDate','careFilterType','tl8Search','careStatsDate'].map(function(id){return {id:id,value:val(id)}})}}
 function snapshot(){var fields={};var card=el('careFormCard');if(card)card.querySelectorAll('input[id],select[id],textarea[id]').forEach(function(e){if(/^c[A-Z]/.test(e.id)&&!e.readOnly)fields[e.id]={value:e.value,checked:e.checked}});return {type:kind(),fields:fields,sources:clone(milkFeedSourcesState()),manual:!!abState().manual,excluded:clone(abState().excluded||{})}}
 function serial(data){return JSON.stringify(data)}
 function contextKey(meta,type){return meta.before&&!w.__careFormIsCopy?'edit:'+meta.before.id:'new:'+type}
 function notice(message){var host=el('careFormCard');if(!host)return;var box=panel('careFormNotice',host);box.hidden=false;box.textContent=message;host.insertBefore(box,el('careStartTimeRow'))}
 // Form input stays only in the current open form. No draft storage or resume UI.
 function stash(){return false}
 function begin(nav){var meta=mybCareUi.session();active={target:target(),key:contextKey(meta,kind()),origin:nav||origin(),submitted:null};var box=el('careFormNotice');if(box)box.hidden=true;review();syncPending()}
 function clearActive(){active=null;var box=el('careFormNotice');if(box)box.hidden=true}
 function committed(r){var timer=loadCareTimer();if(timer&&r&&r.event&&r.event.id===timer.operationEventId){saveCareTimer(null);closeFeedDonePopup()}var nav=active&&clone(active.origin);clearActive();renderIndex();syncPending();return nav}
 function restoreOrigin(nav){if(!nav)return false;var token;w.__careFormReturnContext=null;(nav.filters||[]).forEach(function(f){if(el(f.id))el(f.id).value=f.value});if(el(nav.page))showPage(nav.page);else showPage('careTimeline');if(nav.detail)renderCareStatDetail(nav.detail.type,nav.detail.date);token=++navigation;function scroll(){if(token!==navigation)return;w.scrollTo(nav.x||0,nav.y||0);(nav.scroll||[]).forEach(function(s){var n=el(s.id);if(n){n.scrollTop=s.top;n.scrollLeft=s.left}});var detail=document.querySelector('#careDetailOverlay .careDetailScroll');if(detail&&nav.detail)detail.scrollTop=nav.detailScroll||0}scroll();requestAnimationFrame(function(){requestAnimationFrame(scroll)});return true}
 function model(){var type=kind(),source=val('cFeedSource'),requested=Number(val('cAmount')),sources=milkFeedSourcesState(),total=sources.reduce(function(n,s){return n+Number(s.usedMl||0)},0),waste=Number(val('cFeedWasteMl')||0),issues=[],rows=[];
  if(type==='feed'&&source==='stored'){
   rows.push(['Lấy từ '+sources.length+' bình/túi',total+' ml'],['Bé thực bú',Math.max(0,total-waste)+' ml'],['Thừa/hủy sau bú',waste+' ml']);
   if(!Number.isFinite(requested)||requested<=0)issues.push('Nhập lượng sữa cần lấy.');
   if(!sources.length||Math.abs(requested-total)>0.000001)issues.push('Lượng cần lấy và tổng nguồn đã chọn chưa khớp. Chọn đủ nguồn hoặc chỉnh lượng cần lấy.');
   if(!Number.isFinite(waste)||waste<0||waste>total)issues.push('Lượng thừa/hủy phải từ 0 đến tổng lượng lấy.');
   sources.forEach(function(s){var b=(load().milkInventory||[]).find(function(b){return b.id===s.bagId}),max=b?mybMilkSelection.capacity(b):0;if(!Number.isFinite(Number(s.usedMl))||Number(s.usedMl)<=0||!b||Number(s.usedMl)>max)issues.push('Nguồn '+(b?milkBagDisplayId(b):s.bagId)+' không còn đủ hoặc không còn khả dụng.');if(s.remainderAction==='discard'&&b)rows.push(['Hủy thêm phần còn lại trong '+milkBagDisplayId(b),Math.max(0,max-Number(s.usedMl))+' ml'])});
  }else if(type==='pump'){rows.push(['Lượng hút',val('cAmount')+' ml'],['Bình/túi',(load().milkContainers||[]).find(function(c){return c.id===val('cContainerId')})?.name||'Chưa chọn'],['Bảo quản',isNewPumpForm()?'Ngăn mát':val('cStorage')||'Chưa chọn']);var old=mybCareUi.editing(),bag=old&&(load().milkInventory||[]).find(function(b){return b.id===old.linkedBagId});if(bag&&requested<Number(bag.amount)-Number(bag.remaining))issues.push('Lượng hút không được nhỏ hơn lượng sữa đã sử dụng.');var container=(load().milkContainers||[]).find(function(c){return String(c.id)===String(val('cContainerId'))});if(typeof mybPumpCapacityMessage==='function'){var capWarning=mybPumpCapacityMessage(container,requested);if(capWarning)issues.push(capWarning)}}
  if(type==='weaning'){
   var prepared=Number(val('cWeanPrepared')),consumed=Number(val('cWeanConsumed')),
       unit=val('cWeanUnit')||'g',dish=val('cWeanDish').trim();
   if(dish)rows.push(['Món ăn',dish]);
   if(val('cWeanPrepared')!==''&&val('cWeanConsumed')!==''){
    rows.push(['Đã ăn',consumed+' '+unit],['Còn lại',Math.max(0,prepared-consumed)+' '+unit]);
    if(!Number.isFinite(prepared)||!Number.isFinite(consumed)||prepared<=0||consumed<0||consumed>prepared)issues.push('Lượng ăn phải từ 0 đến lượng chuẩn bị.');
   }
  }
  return {rows:rows,issues:Array.from(new Set(issues))}}
 function review(){var host=el('careFormCard');if(!host)return;var box=panel('careReview',host);box.classList.add('cwSummary');var m=model();box.hidden=!m.rows.length||!w.__careFormModalOpen;box.replaceChildren();if(box.hidden)return;var title=document.createElement('b');title.textContent='Kiểm tra trước khi lưu';box.appendChild(title);var dl=document.createElement('dl');m.rows.forEach(function(row){var dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=row[0];dd.textContent=row[1];dl.append(dt,dd)});box.appendChild(dl);if(m.issues.length){var p=document.createElement('p');p.className='cwWarning';p.textContent=m.issues.join(' ');box.appendChild(p)}host.insertBefore(box,el('careNoteWrap'))}
 function beforeSave(){if(!active&&w.__careFormModalOpen)begin();if(active&&active.target!==target()){say('Kết nối đã thay đổi. Mở lại form trên đúng kết nối.');return false}var p=mybCareRepository.pending();if(p){syncPending();say('Có thao tác chưa xác nhận. Bấm Kiểm tra kết quả lưu trước.');return false}var old=mybCareUi.editing();if(old){var current=(load().careEvents||[]).find(function(x){return x.id===old.id});if(!current||serial(mybCareRepository.expected(current))!==serial(mybCareRepository.expected(old))){say('Bản ghi đã thay đổi hoặc bị xóa. Giữ nội dung, đối chiếu và mở bản mới nhất trước khi sửa.');return false}}
  var m=model();if(m.issues.length){review();say(m.issues[0]);return false}var meta=mybCareUi.session();if(!meta.before&&!meta.newId){meta.newId='CE-'+crypto.randomUUID();mybCareUi.restoreSession(meta)}stash(true);return true}
 function failed(error){stash();syncPending();if(error.code==='CONFLICT'||error.code==='IN_USE')notice(error.message+' Nội dung nhập vẫn được giữ.',false);review()}
 function resolvePendingForm(p,r){var cmd=p.command||{},meta=mybCareUi.session(),id=cmd.event&&cmd.event.id;
  if(!active||!w.__careFormModalOpen||cmd.op!=='save'||!id||!(meta.newId===id||meta.before&&meta.before.id===id)||!active.submitted||serial(snapshot())===active.submitted)return false;
  if(r.event&&Number(r.event.version)===Number(cmd.expected&&cmd.expected.version||0)+1){mybCareUi.restoreSession({before:clone(r.event),newId:''});active.key='edit:'+id;active.submitted=null;el('careEditIndex').value=String((load().careEvents||[]).findIndex(function(x){return x.id===id}));el('careLinkedBagId').value=r.event.linkedBagId||'';w.__careFormIsCopy=false;syncCareFormTitle();notice('Thao tác trước đã lưu. Nội dung vừa thay đổi vẫn ở form này; bấm Lưu để cập nhật cùng bản ghi.');}
  else notice('Thao tác trước đã lưu nhưng bản ghi đã thay đổi. Đối chiếu dữ liệu mới nhất trước khi sửa.');
  return true;
 }

 async function handlePending(retry){if(busy())return false;var p=mybCareRepository.pending();if(!p)return false;if(retry&&retryId!==p.id){say('Kiểm tra kết quả lưu trước khi gửi lại.');return false}stash();verifying=true;syncPending();mybUI.status('carePendingStatus',document.querySelector('main')||document.body,retry?'Đang gửi lại cùng thao tác…':'Đang kiểm tra kết quả lưu…','saving');
  try{var r=await (retry?mybCareRepository.recover():mybCareRepository.verify());if(!r)return false;if(r.status==='not_found'){retryId=p.id;mybUI.status('carePendingStatus',document.querySelector('main'),'Chưa thấy kết quả. Có thể gửi lại nguyên thao tác với cùng mã chống trùng.','pending');return false}retryId='';var preserve=resolvePendingForm(p,r);var meta=mybCareUi.session(),matches=p.command.op==='save'&&p.command.event&&(meta.newId===p.command.event.id||meta.before&&meta.before.id===p.command.event.id),nav=matches&&!preserve?committed():null;if(matches&&!preserve){suspend++;try{resetCareForm();if(w.__careFormModalOpen)closeCareFormModal(false)}finally{suspend--}}
   // A recovered timer write only clears its matching timer; unrelated timers survive.
   var timer=loadCareTimer();if(timer&&p.command.event&&timer.operationEventId===p.command.event.id){saveCareTimer(null);closeFeedDonePopup()}
   if(p.command.event&&p.command.event.type==='transfer'&&typeof tfState==='function'&&tfState().operationEventId===p.command.event.id)tfClose();
   render();udRefreshOpenViews();tfRefreshBehind();if(nav)restoreOrigin(nav);if(p.command.op==='undo')udClear();else{udShow('Lưu thành công','{}');w.__udState.careOperation=r.operationId;}mybUI.status('carePendingStatus',document.querySelector('main'),'Lưu thành công','saved');showToast('Lưu thành công','success');return true;
  }catch(e){failed(e);mybUI.status('carePendingStatus',document.querySelector('main'),e.message,'error');return false}finally{verifying=false;syncPending()}}
 function syncPending(){var p;try{p=mybCareRepository.pending()}catch(e){return}var hosts=[{id:'carePendingGlobal',host:document.querySelector('main')},{id:'carePendingForm',host:el('careFormCard')}];hosts.forEach(function(h){if(!h.host)return;var box=panel(h.id,h.host);box.dataset.cwPending='';box.hidden=!p;box.replaceChildren();if(!p)return;var text=document.createElement('p');text.textContent='Có thao tác chăm sóc chưa xác nhận. Kiểm tra kết quả trước khi lưu thêm.';box.appendChild(text);var actions=document.createElement('div');actions.className='cwActions';var check=button('Kiểm tra kết quả lưu',function(){handlePending(false)});check.disabled=busy();actions.appendChild(check);if(retryId===p.id){var retry=button('Gửi lại nguyên thao tác',function(){handlePending(true)});retry.disabled=busy();actions.appendChild(retry)}box.appendChild(actions);h.host.insertBefore(box,h.host.firstChild)})}
 function renderIndex(){}
 var open=w.openCareFormModal;w.openCareFormModal=function(){if(busy())return;stash();var nav=queuedOrigin||(w.__careFormModalOpen&&active?active.origin:origin());queuedOrigin=null;suspend++;try{var result=open.apply(this,arguments)}finally{suspend--}begin(nav);return result};

 // Capture the inventory/detail origin before the legacy entry point closes it.
 ['editMilkBagFromInventory','editCareRecordFromDetail','openCareAddFromDetail'].forEach(function(name){var base=w[name];if(!base)return;w[name]=function(){queuedOrigin=origin();try{return base.apply(this,arguments)}finally{queuedOrigin=null}}});
 var close=w.closeCareFormModal;w.closeCareFormModal=function(){if(suspend)return close.apply(this,arguments);if(busy())return;stash();var nav=active&&active.origin;var result=close.apply(this,arguments);active=null;suspend++;try{resetCareForm()}finally{suspend--}renderIndex();if(arguments[0]!==false&&nav)restoreOrigin(nav);return result};
 var reset=w.resetCareForm;w.resetCareForm=function(){if(suspend)return reset.apply(this,arguments);if(busy())return;var nav=active&&active.origin;active=null;suspend++;try{var out=reset.apply(this,arguments)}finally{suspend--}if(w.__careFormModalOpen)begin(nav);return out};
 var select=w.selectCareType;w.selectCareType=function(type){if(suspend||!active||kind()===normalizeCareInputType(type))return select.apply(this,arguments);if(busy())return;stash();var nav=active.origin;var old=mybCareUi.editing();suspend++;try{if(!old)resetCareForm();var r=select.apply(this,arguments)}finally{suspend--}begin(nav);return r};
 var page=w.showPage;w.showPage=function(){navigation++;stash();var r=page.apply(this,arguments);if(arguments[0]==='careAdd')renderIndex();return r};
 // Programmatic chip/picker changes do not emit native input; capture after each action.
 document.addEventListener('input',function(e){if(e.target.closest('#careFormCard')){stash();review()}});
 document.addEventListener('change',function(e){if(e.target.closest('#careFormCard')){stash();review()}});
 document.addEventListener('click',function(e){if(e.target.closest('#careFormCard,#milkBagPickerOverlay'))queueMicrotask(function(){if(w.__careFormModalOpen){stash();review()}})},true);
 // No pagehide/visibility/unload draft persistence. Running timer remains separate.
 var startTimer=w.startCareTimer;w.startCareTimer=function(){if(busy())return;var beforeTimer=loadCareTimer(),r=startTimer.apply(this,arguments),timer=loadCareTimer();if(timer&&(!beforeTimer||beforeTimer.startedAt!==timer.startedAt)){timer.operationEventId=timer.operationEventId||'CE-'+crypto.randomUUID();saveCareTimer(timer);if(w.__careFormModalOpen&&!mybCareUi.editing()&&kind()==='feed'){mybCareUi.restoreSession({before:null,newId:timer.operationEventId});stash(true)}}return r};

 var copy=w.copyCareEvent;w.copyCareEvent=function(){var r=copy.apply(this,arguments);if(w.__careFormModalOpen&&w.__careFormIsCopy){var nav=active&&active.origin;suspend++;try{mybCareUi.restoreSession({before:null,newId:''});el('careLinkedBagId').value='';el('cDate').value=today();el('cEndDate').value=today();el('cTimeFrom').value=nowHM();el('cTimeTo').value='';w.__milkFeedSources=[];abReset();abState().manual=true;if(kind()==='feed'){renderMilkSourceList();updateCareFeedWastePreview()}syncCareDurationPreview()}finally{suspend--}begin(nav);stash(true)}return r};
 w.mybCareWorkflow={submitting:function(){if(active){active.submitted=serial(snapshot());stash(true)}},finishForm:function(fn){suspend++;try{return fn()}finally{suspend--}},beforeSave:beforeSave,failed:failed,committed:committed,restoreOrigin:restoreOrigin,syncPending:syncPending,verifyPending:function(){return handlePending(false)},retryPending:function(){return handlePending(true)},stash:stash,review:review,model:model,hasUnsafeDraft:function(){return false},state:function(){return clone(active)}};
 mybUI.ready.then(function(){renderIndex();syncPending()});
})(window);
