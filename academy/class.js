'use strict';
const params=new URLSearchParams(location.search);
let busy=false, loadedPlan=null, viewing='', previousEntry='', sequence=0;
const key=()=>({branch:$('branch').value,classroom:$('classroom').value,date:$('date').value});
const option=value=>'<option>'+esc(value)+'</option>';
const query=data=>new URLSearchParams(data).toString();
let progressSerial=0,projectOnOpen='';
async function refreshProgress() {
  const data=key();
  if(!data.classroom || !data.date || document.hidden)return;
  const serial=++progressSerial;
  const current=()=>serial===progressSerial && query(data)===query(key());
  $('progress').textContent='공유 진도 확인 중…';
  $('refresh-progress').disabled=true;
  $('open').disabled=$('publish').disabled=true;
  try {
    const {key:secret}=await api('/api/daily-settings');
    const store=await dailyStore(secret,data.branch);
    const room=await store.room(data.classroom);
    const months=Object.keys(room.periods).sort();
    const month=months.find(k=>room.periods[k].first<=data.date && data.date<=room.periods[k].last)
      || months.filter(k=>k<=data.date.slice(0,7)).at(-1) || months[0];
    if(!current())return;
    if(!month){$('progress').textContent='이 반의 공유 진도가 없습니다.';return;}
    const doc=await room.read(month);
    if(!current())return;
    const batch=doc.data.batches.find(b=>b.first<=data.date&&data.date<=b.last);
    const result=await api('/api/class/sync',{...data,group:data.classroom,version:doc.version,plan:doc.data.plan,...(window.Academy?{batch}:{})});
    if(!current())return;
    const prefix=result.state==='manual'?'수동 연결 유지 · 공유 진도 참고':'공유 진도';
    $('progress').textContent=prefix+' · '+dailySummary(doc.data.batches.at(-1));
    if(result.state==='linked')await board();
  } catch(err) {
    if(current())$('progress').textContent='공유 진도를 확인하지 못했습니다. '+err.message;
  } finally {
    if(serial===progressSerial){
      $('refresh-progress').disabled=false;
      $('open').disabled=$('publish').disabled=false;
    }
  }
}

async function roomsList(preferred){
  const branch=$('branch').value;
  const rooms=await api('/api/class/rooms?'+query({branch}));
  if(branch!==$('branch').value)return;
  $('classroom').innerHTML=rooms.map(option).join('');
  if(rooms.includes(preferred))$('classroom').value=preferred;
  await board();
}
// 입구 태블릿 수업: 교실 화면도 태블릿과 같은 QR을 띄운다(입력용 인증번호는 쓸 수 없다).
let kioskView={branch:'',off:null,timer:null};
function stopKioskView(){kioskView.off?.();clearInterval(kioskView.timer);kioskView={branch:'',off:null,timer:null};}
function kioskEntry(branch,day){
  const url=new URL('student.html',location.href);
  url.search=new URLSearchParams({branch,v:'2',kiosk:'1'}).toString();
  url.hash=new URLSearchParams({code:day.code,n:day.nonce}).toString();
  return url.href;
}
function watchKioskView(branch){
  if(kioskView.branch===branch)return;
  stopKioskView();
  kioskView.branch=branch;
  kioskView.off=Academy.kiosk.watch(branch,day=>{if(day.code)$('class-qr').src=Academy.qr(kioskEntry(branch,day));});
  // 태블릿이 꺼져 있어도 교실 화면이 열려 있는 동안 QR이 계속 유효하도록 함께 교체한다.
  kioskView.timer=setInterval(()=>{if($('class-display').open)Academy.kiosk.rotate(branch).catch(()=>{});},Academy.kiosk.every);
}
function displayClass(r,data){
  $('share-class').hidden=!!r.legacy;
  $('show-class').hidden=!r.code;
  $('copy-fallback').value=r.entry;
  if(!r.code){
    stopKioskView();
    $('gate').textContent='';
    $('class-qr').removeAttribute('src');
    $('class-display').close();
    return;
  }
  $('display-heading').textContent=data.branch+' · '+data.classroom;
  $('display-day').textContent=data.date.replaceAll('-','. ');
  $('display-range').textContent=r.published?r.ranges.join(' · '):'수업 입실';
  $('gate').closest('.digits').hidden=!!r.kiosk;
  $('class-display').classList.toggle('kiosk-mode',!!r.kiosk);
  $('display-qr-label').textContent=r.kiosk?'입구 태블릿과 같은 QR · 30초마다 바뀝니다':'QR로 인증번호 자동 입력';
  if(r.kiosk){
    $('gate').textContent='';
    watchKioskView(data.branch);
  }else{
    stopKioskView();
    if($('gate').textContent!==r.code||previousEntry!==r.entry){
      $('gate').textContent=r.code;
      $('class-qr').src=Academy.qr(r.entry+'#code='+r.code);
    }
  }
  $('display-total').textContent='출석 '+r.people.filter(p=>['출석','지각','보강'].includes(p.attendance)).length+' / '+r.people.length+'명';
}
if(window.Academy){
  $('show-class').onclick=()=>{
    $('class-display').showModal();
    if(kioskView.branch)Academy.kiosk.rotate(kioskView.branch).catch(()=>{});  // 화면을 열 때 새 QR로
  };
  $('copy-class').onclick=async()=>{
    const field=$('copy-fallback');
    try{await navigator.clipboard.writeText(field.value);notice('학생용 고정 링크를 복사했습니다. 반에 한 번만 공유하세요.');}
    catch{field.hidden=false;field.select();notice('선택한 주소를 복사하세요.');}
  };
}
const attended=p=>['출석','지각','보강'].includes(p.attendance);
let roster=[];
function filterRoster(){
  const filter=$('totals').querySelector('[aria-pressed=true]').dataset.filter;
  const term=$('filterName').value.trim().toLowerCase();
  let visible=0;
  for(const [i,p] of roster.entries()){
    const match=filter==='수강생'||(filter==='출석'?attended(p):p.state===filter);
    const show=match&&(p.name+' '+p.id).toLowerCase().includes(term);
    $('rows').rows[i].hidden=!show;
    if(show)visible++;
  }
  $('none').hidden=visible!==0;
}
function selectFilter(value){
  for(const b of $('totals').children)b.setAttribute('aria-pressed',b.dataset.filter===value);
  filterRoster();
}
$('totals').onclick=e=>{
  const b=e.target.closest('[data-filter]');
  if(b)selectFilter(b.getAttribute('aria-pressed')==='true'?'수강생':b.dataset.filter);
};
$('filterName').oninput=filterRoster;
async function board(){
  const data=key(), scope=query(data), serial=++sequence;
  const changed=scope!==viewing;
  if(changed){
    $('filterName').value='';
    selectFilter('수강생');
    $('generator').href=window.Academy?Academy.generator(scope):'/api/daily-generator?'+scope;
    $('progress').textContent='';
    if(!window.Academy)refreshProgress();
    if(window.Academy){$('copy-fallback').hidden=true;$('class-display').close();}
    $('work').hidden=true;
    $('entrybox').open=false;
    previousEntry='';
    viewing=scope;
  }
  if(!data.classroom||!data.date){
    notice('학생·상담에서 학생을 접수하고 수강반을 저장하면 출석부가 만들어집니다.');return;
  }
  if($('notice').textContent.startsWith('학생·상담에서'))notice();
  const r=await api('/api/class/board?'+scope);
  if(serial!==sequence||scope!==query(key()))return;
  $('work').hidden=false;
  if(window.Academy&&changed)refreshProgress();
  const current=r.today===data.date;
  $('ranges').textContent=r.ranges.length?r.ranges.join(' · '):'이 수업일에 연결된 출제 범위가 없습니다.';
  $('paper-state').textContent=r.published?
    ((r.opened?'시험 진행 중':'응시 마감')+' · 통과 기준 '+r.cutoff+'점'):
    (r.opened?'출석 진행 중 · 시험 준비':r.ranges.length?'출석을 열면 시험이 시작됩니다.':'');
  $('paper-state').hidden=!$('paper-state').textContent;
  $('open').hidden=!current||r.opened;
  $('publish').hidden=!r.opened||r.published||!r.ranges.length;
  $('close').hidden=!r.opened;
  $('cutoff').parentElement.hidden=!current||r.published;
  if(r.published)$('cutoff').value=r.cutoff;
  if(window.Academy)displayClass(r,data);
  if(r.code&&projectOnOpen===scope){
    projectOnOpen='';
    $('class-display').showModal();
  }
  $('entrybox').hidden=!r.entry||!!window.Academy&&!r.legacy;
  if(r.entry&&r.entry!==previousEntry){
    $('entry').href=r.entry;
    $('qr').src=window.Academy?Academy.qr(r.entry):'/api/class/qr?'+scope+'&v='+Date.now();
  }
  previousEntry=r.entry;
  roster=r.people;
  for(const b of $('totals').children){
    const state=b.dataset.filter;
    const count=state==='수강생'?roster.length:roster.filter(p=>state==='출석'?attended(p):p.state===state).length;
    b.innerHTML=state+' <strong>'+count+'<small>명</small></strong>';
  }
  $('rows').innerHTML=r.people.map(p=>'<tr><td><a href="./?student='+encodeURIComponent(p.id)+'"><b>'+esc(p.name)+'</b></a><br><small>'+esc(p.id)+'</small>'+(window.Academy?entryNote(p):'')+'</td><td>'+
    esc(p.attendance||'미확인')+'</td><td data-status="'+esc(p.state)+'"><span>'+esc(p.state)+'</span></td><td>'+ (p.scores.map((v,i)=>(i+1)+'차 <b>'+esc(v)+'점</b>').join(' · ')||'—')+
    '</td><td>'+(current&&p.state!=='소속 변경'?'<button data-id="'+esc(p.id)+'" data-name="'+esc(p.name)+'">확인</button>':'—')+'</td></tr>').join('');
  filterRoster();
  if(window.Academy){
    $('tail-setting').hidden=false;
    $('tail-count').textContent='이름·뒷자리 입실 '+roster.filter(p=>p.entry==='name').length+' / '+roster.length+'명';
  }
  drawReview(data,serial).catch(()=>{});
}
$('tail-file').onchange=async e=>{
  const file=e.target.files[0];e.target.value='';
  if(!file)return;
  try{
    const {lines,skipped,column}=tailLines(await readSheet(file));
    if(!lines.length)throw Error('파일에서 이름과 전화번호를 찾지 못했습니다.');
    $('tail-text').value=lines.join('\n');
    notice('파일의 '+column+'에서 '+lines.length+'명을 읽었습니다(뒷 4자리만 표시). 학생 본인 번호가 맞는지 확인한 뒤 "붙여 넣은 명단 저장"을 누르세요.'+(skipped.length?' 번호가 없어 건너뜀: '+skipped.slice(0,10).join(', ')+(skipped.length>10?' 외 '+(skipped.length-10)+'명':''):''));
  }catch(err){notice(err.message);}
};
$('save-tails').onclick=async()=>{
  const text=$('tail-text').value.trim();
  if(!text)return notice('이름과 전화번호 뒷자리를 붙여 넣으세요.');
  $('save-tails').disabled=true;
  try{
    const {branch,classroom}=key();
    const r=await api('/api/tails',{branch,classroom,text});
    $('tail-text').value='';
    notice(['입실 확인 '+r.saved+'명 저장',r.missing.length?'반에 없는 이름: '+r.missing.join(', '):'',
      r.ambiguous.length?'동명이인(학생 상세에서 개별 입력): '+r.ambiguous.join(', '):'',r.invalid.length?'뒷자리 없음: '+r.invalid.join(', '):'',
      r.dup?.length?'이름·뒷자리가 같아 입실번호로 입실: '+r.dup.join(', '):''].filter(Boolean).join(' · '));
    viewing='';await board();
  }catch(e){notice(e.message);}finally{$('save-tails').disabled=false;}
};
// 학생별 입실 방식 표시(오늘 연 수업은 열 때 정한 방식).
function entryNote(p){
  if(p.entry==='name')return '';
  const text=p.dup?'이름·뒷자리 중복 · 입실번호':p.tail?'오늘은 입실번호 · 다음 출석부터 이름':'뒷자리 미등록';
  return ' <small class="no-tail">'+text+'</small>';
}
let reviewPeople=[];
async function drawReview(data,serial){
  if(!window.ReviewView)return;
  if(!window.Academy){$('review-summary').innerHTML='<p class="note">학생별 오답 기록은 학사운영실 계정에서 확인할 수 있습니다.</p>';$('review-print-class').hidden=$('copy-messages').hidden=true;return;}
  const all=await api('/api/students');
  if(serial!==sequence)return;
  reviewPeople=all.filter(p=>p.branch===data.branch&&p.classroom===data.classroom&&p.status==='등록');
  $('review-summary').innerHTML=ReviewView.classSection(reviewPeople);
  $('review-print-class').hidden=$('copy-messages').hidden=!reviewPeople.length;
}
$('review-print-class').onclick=()=>{if(reviewPeople.length)ReviewView.print(reviewPeople);};
$('copy-messages').onclick=async()=>{
  const due=reviewPeople.filter(p=>ReviewPlan.build(p.grades,ReviewView.today()).words.length);
  if(!due.length){notice('전달할 오답 복습이 없습니다.');return;}
  const ok=await ReviewView.copy(due.map(p=>ReviewView.messageFor(p)).join('\n\n────────\n\n'));
  notice(ok?'오답이 있는 학생 '+due.length+'명의 복습 문구를 복사했습니다.':'복사하지 못했습니다.');
};
$('copy-retest').onclick=async()=>{
  const data=key(),rows=roster.filter(p=>p.state==='재시험'||p.state==='미응시');
  if(!rows.length){notice('재시험·미응시 학생이 없습니다.');return;}
  const text=[data.branch+' '+data.classroom+' '+data.date+' 어휘 데일리 재시험·미응시 '+rows.length+'명',
    ...rows.map(p=>'· '+p.name+' ('+p.id+') '+p.state+(p.scores.length?' · 최근 '+p.scores.at(-1)+'점':''))].join('\n');
  notice(await ReviewView.copy(text)?'재시험·미응시 명단을 복사했습니다.':'복사하지 못했습니다.');
};
async function change(action,extra={}){
  if(busy)return;
  busy=true;
  const selected=key();
  try{
    if(action==='open'||action==='publish'){
      await refreshProgress();
      if(query(selected)!==query(key()))return;
    }
    if(window.Academy&&action==='open')projectOnOpen=query(selected);
    const result=await api('/api/class/'+action,{...selected,...extra});
    if(query(selected)!==query(key()))return;
    if(action==='pin')return result;
    await board();
    notice({open:'출석을 열었습니다.',close:'수업을 마감했습니다.',plan:'선택한 반의 월별 범위를 연결했습니다.',publish:'어휘 데일리를 열었습니다.'}[action]);
  }catch(e){projectOnOpen='';notice(e.message);}finally{busy=false;}
}
$('rows').onclick=async e=>{
  const b=e.target.closest('[data-id]');if(!b)return;
  const result=await change('pin',{student:b.dataset.id});
  if(result){$('person').textContent=b.dataset.name+' · '+b.dataset.id;$('pin').textContent=result.pin;$('pin-tail').textContent=result.entry==='name'?'이 학생은 오늘 이름과 전화번호 뒷자리('+result.tail+')로 입실합니다. 아래 입실번호로는 입실되지 않습니다.':result.dup?'같은 이름·뒷자리 학생이 있어 아래 입실번호로 입실합니다.':result.tail?'오늘은 아래 입실번호로 입실합니다. 다음 출석 열기부터 이름과 뒷자리로 입실합니다.':'';$('code').showModal();}
};
$('code').onclose=()=>{$('pin').textContent='';};
$('open').onclick=()=>change('open',{cutoff:Number($('cutoff').value)});
$('publish').onclick=()=>change('publish',{cutoff:Number($('cutoff').value)});
$('close').onclick=()=>change('close');
function loadPlan(p){
    if(p.format!=='eduwill.daily.v1'||!Array.isArray(p.groups)||!p.groups.length)throw Error('어휘 생성기의 월별 범위 파일을 선택하세요.');
    loadedPlan=p;$('group').innerHTML=p.groups.map(option).join('');
    if(p.groups.includes(key().classroom))$('group').value=key().classroom;
}
$('refresh-progress').onclick=refreshProgress;
document.addEventListener('visibilitychange',()=>{if(!document.hidden && !busy)refreshProgress();});
$('file').onchange=async e=>{
  loadedPlan=null;$('group').innerHTML='';
  try{
    const file=e.target.files[0];if(!file)return;
    loadPlan(JSON.parse(await file.text()));
  }catch(err){notice(err.message);}
};
$('plan').onsubmit=e=>{e.preventDefault();if(loadedPlan)change('plan',{plan:loadedPlan,group:$('group').value});};
$('branch').onchange=()=>{roomsList('').catch(e=>notice(e.message));kioskSetting();};
$('classroom').onchange=$('date').onchange=()=>board().catch(e=>notice(e.message));
let staffBranch='';
async function kioskSetting(){
  if(!window.Academy)return;
  const branch=$('branch').value;
  try{
    const c=await api('/api/kiosk-config?'+query({branch}));
    if(branch!==$('branch').value)return;
    $('kiosk-enabled').checked=!!c.enabled;
    $('kiosk-enabled').disabled=staffBranch!==branch||!!c.unavailable;
    $('kiosk-unavailable').hidden=!c.unavailable;
    $('kiosk-actions').hidden=!(c.enabled&&staffBranch===branch);
    $('share-note').textContent=c.enabled?'입구 태블릿 사용 중: 학생은 태블릿 QR을 스캔해 입실합니다. 이 링크는 태블릿을 끈 날을 위한 예비용입니다.':'첫 수업 전에 한 번만 공유하세요. 매 수업의 QR과 인증번호는 자동으로 바뀝니다.';
    $('kiosk-setting').hidden=false;
  }catch{$('kiosk-setting').hidden=true;}
}
// 입구 태블릿 연결: 2분 동안 한 번 쓰는 연결 QR을 띄운다(태블릿 계정 없음). renew는 지금 연결된 태블릿을 모두 끊는다.
let pairTimer=null,pairSeq=0;  // 겹친 요청(두 번 누름)은 마지막 것만 화면에 쓴다
function pairUrl(branch,token){
  const url=new URL('kiosk.html',location.href);
  url.hash=new URLSearchParams({b:branch,p:token}).toString();
  return url.href;
}
function clearPair(text=''){
  clearInterval(pairTimer);
  $('pair-qr').removeAttribute('src');
  delete $('pair-dialog').dataset.url;
  $('pair-time').textContent=text;
}
async function showPair(renew=false){
  const branch=$('branch').value,seq=++pairSeq;
  clearPair('연결 QR을 만드는 중…');
  if(!$('pair-dialog').open)$('pair-dialog').showModal();
  try{
    const r=await api('/api/kiosk-pair',{branch,renew});
    if(renew)notice('지금까지 연결된 입구 태블릿을 모두 끊었습니다. 새 QR로 태블릿을 다시 연결하세요.');
    if(seq!==pairSeq)return;
    const url=pairUrl(branch,r.token),until=Date.now()+(r.ms||120000);
    $('pair-qr').src=Academy.qr(url);
    $('pair-dialog').dataset.url=url;
    const left=()=>{
      const rest=Math.ceil(Math.max(0,until-Date.now())/1000);
      if(!rest){clearPair('시간이 지났습니다. [새 QR]을 누르세요.');return;}
      $('pair-time').textContent=Math.floor(rest/60)+':'+String(rest%60).padStart(2,'0')+' 남음';
    };
    clearInterval(pairTimer);left();pairTimer=setInterval(left,1000);
  }catch(err){if(seq===pairSeq)clearPair(err.message);}
}
if(window.Academy){
  $('kiosk-pair').onclick=()=>showPair(false);
  $('pair-again').onclick=()=>showPair(false);
  $('pair-renew').onclick=()=>{
    if(confirm('지금 연결된 입구 태블릿을 모두 끊고 새로 연결할까요?\n끊긴 태블릿은 새 연결 QR을 스캔해야 다시 출석 QR을 띄웁니다.'))showPair(true);
  };
  // 입구에 PC·노트북 화면을 둘 때: 이 기기에서 입구 화면을 열고(연결 QR 한 번 사용), 다음 태블릿을 위해 새 QR을 띄운다.
  $('pair-here').onclick=()=>{
    const url=$('pair-dialog').dataset.url;
    if(!url)return;
    window.open(url,'_blank','noopener');
    showPair(false);
  };
  $('pair-dialog').addEventListener('close',()=>{pairSeq++;clearPair();});
}
$('kiosk-enabled').onchange=async e=>{
  const branch=$('branch').value,enabled=e.target.checked;
  e.target.disabled=true;
  try{
    await api('/api/kiosk-config',{branch,enabled});
    if(enabled){
      notice('입구 태블릿을 켰습니다. 오늘 출석을 여는 중입니다…');
      const r=await autoOpenAttendance({staff:{branch}},{force:true});
      notice([autoOpenSummary(r)||'오늘 새로 열 반이 없습니다.','[입구 태블릿 연결]을 눌러 태블릿 카메라로 연결 QR을 스캔하세요',
        r?.manual.length?'이미 반별로 연 반('+r.manual.join(', ')+')은 오늘은 기존 반 QR로 입실하고, 다음 출석 열기부터 태블릿 QR을 씁니다.':''].filter(Boolean).join(' · '));
      viewing='';await board();
    }else notice('입구 태블릿을 껐습니다. 이미 연 오늘 수업은 계속 태블릿 QR이 필요합니다(교실 화면을 열면 같은 QR이 표시됩니다). 반별 인증번호로 바꾸려면 그 반을 수업 마감한 뒤 출석 열기를 다시 누르세요.');
  }catch(err){e.target.checked=!enabled;notice(err.message);}
  finally{kioskSetting();}
};
async function start(){
  const session=await api('/api/session');
  if(!session.staff){location.replace('./');return;}
  const branches=session.staff.branch==='본부'?session.branches:[session.staff.branch];
  if(window.Academy){
    const exit=document.createElement('button');
    exit.textContent=session.staff.branch+' · 로그아웃';
    exit.onclick=async()=>{await api('/api/logout',{});location.replace('./');};
    document.querySelector('header').append(exit);
  }
  staffBranch=session.staff.branch;
  $('branch').innerHTML=branches.map(option).join('');
  if(branches.includes(params.get('branch')))$('branch').value=params.get('branch');
  $('date').value=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul'}).format(new Date());
  await roomsList(params.get('classroom'));
  kioskSetting();
  if(params.has('plan')&&sessionStorage.getItem('ops.plan')){
    loadPlan(JSON.parse(sessionStorage.getItem('ops.plan')));
    $('file').required=false;
    $('file').parentElement.hidden=true;
    $('importbox').open=true;
    sessionStorage.removeItem('ops.plan');
    notice('시험지 '+loadedPlan.tests.length+'개를 가져왔습니다. 수강반과 생성기의 반을 확인한 뒤 연결하세요.');
  }
  api('/api/materials?tools=1').then(r=>{$('local-generator').hidden=!r.tools.includes('daily');}).catch(e=>notice(e.message));
  if(window.Academy)window.addEventListener('academy-changed',()=>roomsList(key().classroom).catch(e=>notice(e.message)));
  else setInterval(()=>{if(!document.hidden&&!busy)board().catch(e=>notice(e.message));},6000);
}
start().catch(e=>notice(e.message));
