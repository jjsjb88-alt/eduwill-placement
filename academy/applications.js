'use strict';
let filingDraft;
const submittedStates=['접수 완료','예비','합격','불합격'];
if(window.Academy)submittedStates.push('추가합격');
function portalLinks(){
  return '<div class="buttons">'+[
    link('https://enter.jinhakapply.com/','진학어플라이 ↗'),
    link('https://www.uwayapply.com/','유웨이어플라이 ↗'),
    link(counseling+'quotas/','모집요강·전형일정 ↗')
  ].join('　')+'</div>';
}
function applicationsView(){
  const active=s.applications.filter(r=>r.state!=='취소');
  const count=state=>active.filter(r=>r.state===state).length;
  const received=active.filter(r=>submittedStates.includes(r.state)).length;
  const rows=s.applications.map((r,i)=>{
    const clash=r.exam&&r.state!=='취소'&&active.some(a=>a!==r&&a.exam===r.exam);
    const due=r.deadline&&['지원 확정','상담 추천'].includes(r.state)&&r.deadline<=day();
    const dates=[r.deadline?'원서 '+r.deadline:'',r.documents?'서류 '+r.documents:'',r.exam?'시험 '+r.exam:''];
    const reminders=[clash?'같은 날 시험 확인':'',due?'접수 여부 확인':''];
    return [
      esc(r.year+' '+r.school+' '+r.campus)+'<br><strong>'+esc(r.department)+'</strong><br>'+esc(r.track+' '+r.field+' '+r.band),
      dates.filter(Boolean).map(esc).join('<br>')+'<div class="warn">'+reminders.filter(Boolean).join(' · ')+'</div>',
      (r.firstResult?'1차 '+esc(r.firstResult)+'<br>':'')+'<strong>'+esc(r.state==='합격'?'최종 합격':r.state==='불합격'?'최종 불합격':r.state)+'</strong><br>'+esc(r.receipt)+'<br>'+link(r.portal,'접수처 ↗'),
      esc(r.memo),permitted()?'<button data-filing="'+i+'">수정</button>':'조회'
    ];
  });
  if(window.SeasonView)setTimeout(()=>SeasonView.fill());  // 배치상담의 지원 확정과 일정을 채운다
  return '<section>'+(window.SeasonView?SeasonView.student():'')+'<div class="shelf-title"><h2>원서 접수·결과</h2>'+
    (permitted()&&s.status==='등록'?btn('원서 추가','add-filing','primary'):'')+'</div>'+
    portalLinks()+'<p class="note">학생이 접수처에서 결제·제출을 마치면 접수 완료로 기록하세요.</p>'+
    '<p>상담 추천 '+count('상담 추천')+'건　지원 확정 '+count('지원 확정')+'건　접수 완료(결과 포함) '+received+'건　최종 합격 '+(count('합격')+count('추가합격'))+'건</p>'+
    table(['학교·모집단위','일정','진행 상태','메모','관리'],rows)+'</section>';
}
function editApplication(unit, report){
  const old=unit&&s.applications.find(a=>a.year===(unit.year||2027)&&
    ['school','campus','department','track','field'].every(key=>a[key]===unit[key]));
  filingDraft={revision:old?.revision||0};
  let target;
  if(unit){
    const {school,campus,department,track,field}=unit;
    Object.assign(filingDraft,{school,campus,department,track,field,year:unit.year||2027,report:report||old?.report,...(unit.dates?{from:'placement'}:{})});
    target='<h3>'+esc(school+' '+campus+' '+department)+'</h3><p>'+esc(track+' '+field+' '+unit.band)+'</p>';
  }else{
    target='<div class="grid">'+input('학년도','year','number','2027','required min="2000" max="2100"')+
      select('전형','track',['일반','학사'],s.track)+input('대학','school','text','','required')+
      input('캠퍼스','campus')+input('모집단위','department','text','','required')+input('계열','field')+'</div>';
  }
  const states=['상담 추천','지원 확정'];
  if(old&&old.state!=='취소')states.push(...submittedStates,'취소');
  if(old?.state==='취소')states.push('취소');
  openDialog('<h2>'+esc(s.name)+' 원서 관리</h2>'+portalLinks()+'<form id="application">'+target+
    '<div class="grid">'+select('지원 상태','state',states,old?.state||'지원 확정')+
    (window.Academy&&old?select('1차 결과','firstResult',['','합격','불합격'],old.firstResult):'')+
    input('접수번호 또는 수험번호','receipt','text',old?.receipt)+
    input('원서 마감일','deadline','date',old?.deadline||unit?.deadline)+input('서류 마감일','documents','date',old?.documents||unit?.documents)+
    input('시험일','exam','date',old?.exam||unit?.exam)+'</div>'+
    input('해당 대학 접수 링크','portal','url',old?.portal,'placeholder="https://…"')+
    '<label>메모<textarea name="memo" maxlength="1000" placeholder="마감 시각, 고사장, 예비번호 등">'+esc(old?.memo)+'</textarea></label>'+
    '<button class="primary">지원 기록 저장</button></form>');
  const form=document.getElementById('application'),first=form.elements.firstResult;
  if(first)form.onchange=()=>{
    const conflict=first.value==='불합격'&&['합격','추가합격','예비'].includes(form.elements.state.value);
    first.setCustomValidity(conflict?'1차 불합격과 최종 결과가 충돌합니다. 두 항목을 확인하세요.':'');
  };
}
document.getElementById('goApplications').onclick=()=>{if(!pending)chooseStudent(5);};
