(function(w){
 'use strict';
 function validate(ev){
  if(!ev||!ev.id||!ev.type||!/^\d{4}-\d{2}-\d{2}$/.test(ev.date||''))throw new Error('Thiếu ghi nhận hoặc ngày.');
  if(!Number.isFinite(ev.amount)||ev.amount<0||ev.amount>100000)throw new Error('Lượng không hợp lệ.');
  if(ev.type==='weaning'){
   var e=ev.extra||{},u=ev.unit,p=Number(e.prepared),a=ev.amount;
   if(!String(e.dish||'').trim()||String(e.dish||'').length>120||!['g','ml'].includes(u)||!Number.isFinite(p)||p<=0||p>9999||a>p)throw new Error('Bữa ăn dặm không hợp lệ: cần tên món, lượng chuẩn bị và lượng đã ăn đúng đơn vị.');
   if((e.discarded!=null&&(!Number.isFinite(Number(e.discarded))||Number(e.discarded)<0||Number(e.discarded)>p||Math.abs((p-Number(e.discarded))-a)>0.11))||!Array.isArray(e.ingredients)||e.ingredients.length>30||!['Truyền thống','BLW','Kết hợp'].includes(e.method)||!['Thích','Bình thường','Không thích','Từ chối'].includes(e.reaction))throw new Error('Thông tin bữa ăn dặm không hợp lệ.');
  }
  if(ev.type==='pump'&&typeof w.load==='function'){
   var containers=w.load().milkContainers||[],c=containers.find(function(x){return String(x.id)===String(ev.extra&&ev.extra.containerId)});
   if(c&&typeof w.mybPumpCapacityMessage==='function'){
    var detail=w.mybPumpCapacityMessage(c,ev.amount);
    if(detail){var err=new Error(detail);err.code='CAPACITY_EXCEEDED';throw err}
   }
  }
  if(ev.type==='feed'&&ev.source==='stored'){
   var sources=ev.milkSources||[],seen={},total=0;
   sources.forEach(function(s){if(!s.bagId||seen[s.bagId]||!Number.isFinite(s.usedMl)||s.usedMl<=0)throw new Error('Nguồn sữa không hợp lệ.');seen[s.bagId]=true;total+=s.usedMl});
   if(!sources.length||ev.amount!==total-Number(ev.wasteMl||0))throw new Error('Lượng lấy ra và lượng bé bú không khớp.');
  }
  return ev;
 }
 w.mybCareService={validate:validate,
  save:function(ev,before){ev=JSON.parse(JSON.stringify(ev));delete ev.updatedAt;delete ev.version;validate(ev);return mybCareRepository.write({op:'save',event:ev,expected:mybCareRepository.expected(before)})},
  remove:function(before){return mybCareRepository.write({op:'delete',event:{id:before.id},expected:mybCareRepository.expected(before)})},
  undo:function(id){return mybCareRepository.write({op:'undo',operationId:id})}
 };
})(window);
