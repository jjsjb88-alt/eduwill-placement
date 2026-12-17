import {createApplicationPolicy,confirmedKeys,canConfirm,planApplicationChange} from './application-policy.js?v=20261217-diary';
'use strict';
(() => {
  const $=id=>document.getElementById(id), dialog=$('applicationDialog'), retry=$('recordRetry');
  let student, epoch=0, store, user, stop, ready=false, busy=false, records=new Set(), target, desired, notice='';
  const key=r=>[r.school,r.campus,r.department,r.field,r.track].join('|');
  let policy=new Map(), waitingRegistration=false;
  const confirmed=row=>confirmedKeys(row,records,policy).length>0;
  const blocked=row=>!canConfirm(row,policy);
  let panelRow, panelLine, panelMessage='';
  // Only the explicitly paired, same-site staff diary receives confirmed choices.
  // No report key, student ID, scores or credentials leave this page.
  const diaryButton=$('openDiary');
  let diary=null,connected=false,last='';
  function sendDiary(clear=false){
    if(!connected||!diary||diary.closed)return;
    try{
      if(diary.location.href.split('#')[0]!==new URL('academy/',location.href).href)return;
    }catch{return;}
    let data=null;
    if(!clear&&ready&&student){
      const current=new Map();
      for(const entry of policy.values())for(const alias of entry.aliases){
        if(records.has(alias))current.set(alias,key(entry.record));
      }
      const choices=[...new Set([...records].map(k=>current.get(k)||k))];
      data={name:$('student').textContent,branch:$('branch').textContent.split(' · ')[0],choices,epoch};
    }
    const payload=JSON.stringify(data);
    if(last!==payload)diary.postMessage({type:'placement-choices',data},location.origin);
    last=payload;
  }
  function openDiary(){
    if(!ready){showAccount(null);return;}
    if(diary&&!diary.closed&&connected){
      diary.focus();diary.postMessage({type:'placement-show'},location.origin);return;
    }
    connected=false;
    diary=window.open('./academy/#placement','_blank');
    if(!diary)$('recordStatus').textContent='팝업을 허용한 뒤 스마트 다이어리를 다시 열어 주세요.';
  }
  if(diaryButton&&window.addEventListener){
    diaryButton.onclick=openDiary;
    window.addEventListener('message',e=>{
      if(e.origin!==location.origin||!e.source)return;
      // The placement tab may have been locked and reloaded with its diary still open.
      if(!diary&&e.data?.type==='diary-ready'&&e.source.opener===window)diary=e.source;
      if(e.source!==diary)return;
      if(e.data?.type==='diary-ready'){connected=true;last='';sendDiary();}
      if(e.data?.type==='diary-end')connected=false;
    });
    $('lock').addEventListener('click',()=>sendDiary(true),true);
    window.addEventListener('pagehide',()=>sendDiary(true));
    if(location.hash==='#diary'&&window.opener){
      diary=window.opener;
      diary.postMessage({type:'placement-ready'},location.origin);
    }
  }
  function refresh(){
    if(diaryButton){
      diaryButton.textContent='스마트 다이어리'+(ready?' · '+records.size+'건':'')+' ↗';
      diaryButton.title=ready?'이 학생의 지원 확정 대학과 시험 일정 보기':'지원 기록을 먼저 연결하세요.';
      sendDiary();
    }
    for(const line of $('rows').querySelectorAll('.dept')){
      const mark=line.querySelector('.confirmed');
      if(mark)mark.hidden=!ready || !confirmed(policy.get(line.dataset.choice)?.record);
    }
    $('recordAccount').textContent=ready?'연결된 상담 계정':waitingRegistration?'상담자 등록 확인':'지원 기록 연결';
    $('recordStatus').textContent=notice;
    if(panelRow){
      const isConfirmed=ready && confirmed(panelRow);
      $('panelSave').textContent=isConfirmed?'확정 취소':'지원 확정';
      const unavailable=blocked(panelRow)&&!isConfirmed;
      $('panelSave').disabled=!student||busy||unavailable;
      const provisional=policy.get(key(panelRow))?.state?.provisional;
      $('panelStatus').textContent=panelMessage || (isConfirmed?'지원 확정됨':unavailable?'모집 여부와 연결 근거를 확인한 뒤 확정할 수 있습니다.':
        provisional?'2027 모집표 미연결 · 모집요강에서 모집 여부를 확인한 뒤 확정해 주세요.':'');
    }
    const previous=$('previousChoices');
    previous.replaceChildren();
    if(ready)for(const id of records){
      const [school,campus,department,field,track]=id.split('|');
      if([...policy.values()].some(entry=>entry.aliases.has(id)))continue;
      const button=document.createElement('button');button.type='button';button.className='quiet';
      button.textContent=[school,campus,department,field,track].filter(Boolean).join(' · ');
      button.onclick=()=>showAccount({school,campus,department,field,track,verdict:'이전 지원 기록'});
      previous.append(button);
    }
    $('previousApplications').hidden=!previous.childElementCount;
    if(!dialog.open)return;
    $('recordMessage').textContent=waitingRegistration?
      user.email+' · 관리자에게 이 이메일의 상담자 등록을 요청해 주세요. 등록 후 아래 버튼을 누르면 바로 확인할 수 있습니다.':
      notice || (ready && user?user.email:'');
    $('recordGoogle').hidden=!store || !!user;
    if(retry)retry.hidden=!user || ready || busy;
    $('recordLogout').hidden=!user;
    $('recordGoogle').disabled=$('recordLogout').disabled=busy;
    $('recordSave').hidden=!target || !ready || (desired && target.verdict==='이전 지원 기록');
    $('recordSave').disabled=busy||!!(desired&&blocked(target));
    $('recordSave').textContent=desired?'지원 확정':'확정 취소';
    $('recordClose').disabled=busy && ready;
  }
  function detached(){
    ++epoch;
    if(stop)stop();
    sendDiary(true);
    stop=null;ready=false;busy=false;waitingRegistration=false;records=new Set();notice='';
  }
  function message(err){
    switch(err?.code){
      case 'permission-denied':return '기록 권한이 없습니다. 상담 계정 등록과 저장소 규칙을 확인해 주세요.';
      case 'auth/popup-closed-by-user':return 'Google 로그인을 취소했습니다.';
      case 'auth/popup-blocked':return '브라우저에서 Google 로그인 팝업을 허용해 주세요.';
      case 'auth/unauthorized-domain':return 'Firebase에 현재 사이트 도메인을 등록해 주세요.';
      case 'auth/operation-not-allowed':return 'Firebase Authentication에서 Google 로그인 제공업체를 사용 설정하고 저장해 주세요.';
      default:return '지원 기록에 연결하지 못했습니다. 연결 상태를 확인하고 다시 시도해 주세요.';
    }
  }
  async function attach(login=false){
    detached();
    const token=epoch;busy=true;notice='지원 기록을 확인하고 있습니다.';refresh();
    try{
      // Call login in the original button gesture once the SDK is available.
      if(!store)store=await import('./application-store.js');
      const account=login?await store.login():await store.account();
      if(token!==epoch)return;
      user=account;
      if(!user){busy=false;notice='등록된 업무용 Google 계정으로 연결해 주세요.';refresh();return;}
      const allowed=await store.authorized(user);
      if(token!==epoch)return;
      if(!allowed){busy=false;waitingRegistration=true;notice='상담자 등록이 필요합니다.';refresh();return;}
      sessionStorage.setItem('placement-record-session','1');
      stop=store.subscribe(student,nextRecords=>{
        if(token!==epoch)return;
        const wasReady=ready;
        if(panelRow && confirmedKeys(panelRow,records,policy).length!==confirmedKeys(panelRow,nextRecords,policy).length)panelMessage='';
        records=nextRecords;ready=true;
        if(!wasReady){busy=false;notice='';if(target)desired=!confirmed(target);}
        refresh();
      },err=>{
        if(token===epoch){ready=false;busy=false;records.clear();notice=message(err);refresh();}
      });
    }catch(err){if(token===epoch){busy=false;notice=message(err);refresh();}}
  }
  function clearPreview(){
    panelLine?.removeAttribute('aria-current');panelLine=null;panelRow=null;panelMessage='';
    $('panelContent').hidden=true;$('panelEmpty').hidden=false;
    $('recordComparison').replaceChildren();$('recordQuotaBasis').replaceChildren();
    for(const id of ['recordSchool','recordMeta','recordTitle','recordReason','panelStatus'])$(id).textContent='';
  }
  function preview(line,row,reason,estimated,showQuota,displayCampus){
    if(panelLine===line)return;
    panelLine?.removeAttribute('aria-current');panelLine=line;panelRow=row;panelMessage='';
    line.setAttribute('aria-current','true');
    $('panelEmpty').hidden=true;$('panelContent').hidden=false;
    $('recordTitle').textContent=row.department;
    $('recordSchool').textContent=[row.school,row.track && row.track.replace(/편입(?:학)?$/,'')+'편입'].filter(Boolean).join(' / ');
    const field=policy.get(key(row))?.state?.naturalEnglish&&row.field!=='이학·사회'?'자연':row.field;
    $('recordMeta').textContent=[$('student').textContent,displayCampus,field,estimated].filter(Boolean).join(' · ');
    const grade=$('recordGrade');
    grade.querySelector('b').textContent=row.verdict==='판정 자료 없음'?'판정 미산출':row.verdict;
    const gradeLabel=grade.querySelector('small');
    if(gradeLabel)gradeLabel.textContent=policy.get(key(row))?.state?.provisional?'참고 판정':'현재 판정';
    grade.dataset.band=row.verdict;
    const chart=$('recordComparison');chart.replaceChildren();
    $('recordJustification').hidden=!reason;
    $('recordReason').textContent=!['안정','적정','도전'].includes(row.verdict)?(reason?'과거 기록 · '+reason:''):estimated||row?.verdict==='판정 자료 없음'?reason:
      reason?'판정 근거 · '+reason+' 비교 구간은 같은 학교·학과·전형의 과거 합격 자료를 바탕으로 정합니다. 구간 아래는 도전, 구간 안은 적정, 상한을 넘으면 안정입니다.':'';
    const quota=$('recordQuotaBasis');
    if(quota){quota.replaceChildren();quota.hidden=!showQuota;if(showQuota)showQuota(quota,chart);}
    $('recordJustification').open=!!reason && (!chart.childElementCount||row.verdict==='판정 자료 없음');
    refresh();
    if(window.matchMedia('(max-width:959px)').matches){
      $('recordTitle').focus({preventScroll:true});
      $('departmentPanel').scrollIntoView({block:'start'});
    }
  }
  function showAccount(row){
    target=row;desired=row?!confirmed(row):null;
    $('accountTitle').textContent=row?.verdict==='이전 지원 기록'?'이전 지원 기록':'상담 계정';
    $('accountTarget').textContent=row?[$('student').textContent,row.school,row.department,row.track].filter(Boolean).join(' · '):'';
    dialog.showModal();refresh();
    if(!ready&&!busy)void attach();
  }
  $('recordGoogle').onclick=()=>attach(true);
  if(retry)retry.onclick=()=>attach();
  $('recordLogout').onclick=async()=>{
    detached();const token=epoch;busy=true;refresh();
    try{await store.logout();sessionStorage.removeItem('placement-record-session');if(token===epoch){user=null;notice='업무 계정 연결을 해제했습니다.';}}
    catch(err){if(token===epoch)notice=message(err);}
    finally{if(token===epoch){busy=false;refresh();}}
  };
  async function save(row,wanted){
    if(!row||!ready||busy)return;
    let changes;
    try{changes=planApplicationChange(row,wanted,records,policy);}
    catch(err){panelMessage=notice=err.message;refresh();return;}
    if(!changes.length)return;
    const token=epoch,studentAtStart=student;
    busy=true;notice='저장 중입니다.';refresh();
    try{
      for(const change of changes){
        if(token!==epoch)return;
        if(change.confirmed&&!canConfirm(row,policy))throw Error('모집 상태가 바뀌었습니다. 학과를 다시 확인해 주세요.');
        await store.save(studentAtStart,change.row,change.confirmed);
        if(token!==epoch)return;
        if(change.confirmed)records.add(key(change.row));else records.delete(key(change.row));
      }
      const result=wanted?'지원을 확정했습니다.':'지원 확정을 취소했습니다.';
      notice=[row.school,row.department,row.track].filter(Boolean).join(' · ')+' — '+result;
      if(panelRow && key(panelRow)===key(row))panelMessage=result;
      if(dialog.open && target===row)dialog.close();
    }catch(err){if(token===epoch){notice=message(err);if(panelRow && key(panelRow)===key(row))panelMessage=notice;}}
    finally{if(token===epoch){busy=false;refresh();}}
  }
  function toggle(row){
    if(!row)return;
    if(blocked(row)&&!confirmed(row)){panelMessage='모집 여부와 연결 근거를 확인한 뒤 확정할 수 있습니다.';refresh();return;}
    if(!ready){showAccount(row);return;}
    void save(row,!confirmed(row));
  }
  $('panelSave').onclick=()=>toggle(panelRow);
  $('panelClose').onclick=()=>{
    panelLine?.focus({preventScroll:true});
    clearPreview();
  };
  $('recordSave').onclick=()=>save(target,desired);
  $('recordClose').onclick=()=>dialog.close();
  dialog.oncancel=e=>{if(busy && ready)e.preventDefault();};
  dialog.onclose=()=>{target=null;};
  $('recordAccount').onclick=()=>showAccount(null);
  window.applicationRecords={
    clearPreview,
    select(id,schools=[]){
      policy=createApplicationPolicy(schools);
      clearPreview();$('previousApplications').open=false;
      detached();student=id;target=null;if(dialog.open)dialog.close();refresh();
      if(id && sessionStorage.getItem('placement-record-session'))void attach();
    },
    bind(line,row,box,reason,estimated=false,showQuota,displayCampus=row.campus){
      line.dataset.choice=key(row);line.tabIndex=0;line.setAttribute('role','button');
      line.title='선택하면 모집 여부와 판정 근거를 확인할 수 있습니다.';
      line.setAttribute('aria-controls','departmentPanel');
      const open=e=>{if(!e||e.detail<2)preview(line,row,reason,estimated,showQuota,displayCampus);};
      line.onclick=open;
      line.onkeydown=e=>{
        if(e.key==='Enter'||e.key===' '){
          e.preventDefault();if(e.repeat)return;
          open();$('recordTitle').focus();
        }
      };
      const mark=document.createElement('small');mark.className='confirmed';mark.textContent='지원 확정 ✓';
      mark.hidden=!ready||!confirmed(row);box.append(mark);
    }
  };
})();
