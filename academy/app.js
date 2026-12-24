'use strict';
const $=id=>document.getElementById(id);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link=(url,label)=>/^https?:\/\//i.test(url||'')?'<a class="link" target="_blank" rel="noopener" href="'+esc(url)+'">'+esc(label)+'</a>':'';
// value를 따로 적는다. 글자만 적으면 앞뒤 공백과 겹친 공백이 사라져 값이 원래 이름(엑셀 시트 등)과 달라진다.
const options=(items,selected)=>items.map(v=>'<option value="'+esc(v)+'" '+(v===selected?'selected':'')+'>'+esc(v)+'</option>').join('');
const input=(label,key,type='text',value='',extra='')=>'<label>'+label+'<input name="'+key+'" type="'+type+'" value="'+esc(value)+'" '+extra+'></label>';
const select=(label,key,items,selected)=>'<label>'+label+'<select name="'+key+'">'+options(items,selected)+'</select></label>';
const btn=(text,act,css='')=>'<button type="button" data-act="'+act+'" class="'+css+'">'+text+'</button>';
const day=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul'}).format(new Date());
const showval=v=>v==null?'—':esc(v);
const formData=form=>Object.fromEntries(new FormData(form));
function table(headers,rows){return rows.length?'<div class="scroll"><table><thead><tr>'+headers.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>':'<p class="note">등록된 기록이 없습니다.</p>';}
let session,people=[],s=null,tab=0,selection=0,noticeTimer,report=null,reportId=0,found=[],units=[],ticket=null,draftKey='',pending=false;
const stages=[window.Academy?'상담':'신규상담','학생관리','성적관리','기출모의고사','배치상담','원서·결과'];
function msg(text){$('feedback').textContent=text;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('feedback').textContent='',9000);}
async function api(path,data){
 if(window.Academy)return Academy.api(path,data);
 const response=await fetch('/api/'+path,data===undefined?{}:{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
 const res=await response.json();if(!response.ok)throw Error(res.error||'요청을 처리하지 못했습니다.');return res;
}
function permitted(){return s&&(s.branch===session.staff.branch||session.staff.branch==='본부');}
function bootForm(){
 $('workspace').hidden=true;$('account').textContent='';$('signin').innerHTML=signInView();
}
async function boot(){session=await api('session');if(!session.staff){bootForm();return;}
 $('signin').innerHTML='';$('account').innerHTML=icon('user-round')+'<span>'+esc(session.staff.login)+'</span><button data-act="logout" title="로그아웃" aria-label="로그아웃">'+icon('log-out')+'</button>';
 $('scope').innerHTML=options(window.Academy&&session.staff.branch!=='본부'?session.branches:['전 분원',...session.branches]);await reloadList();
 $('sections').hidden=false;
 if(location.hash==='#placement'&&window.openLinkedDiary){window.openLinkedDiary();return;}
 const target=new URLSearchParams(location.search).get('student');
 if(people.some(person=>person.id===target)){
   history.replaceState(null,'','./');
   tab=studentStage=2;await openStudent(target);return;
 }
 showHome();
 autoOpen();
}
// 입구 태블릿 분원: 업무 홈을 열 때, 켜 둔 화면으로 돌아올 때, 밤새 켜 둔 화면의 날짜가 바뀔 때 오늘 출석을 연다(같은 날은 한 번만).
let autoOpening=null,autoTold={day:'',texts:new Set()},checkedSeats=false;
function autoOpen(){
 if(!window.autoOpenAttendance||!session?.staff||autoOpening)return;
 // 같은 안내를 5분마다 반복해 띄우지 않는다. 날짜가 바뀌면 다시 알린다.
 const say=(...texts)=>{
  const day=new Date().toDateString(),list=texts.filter(Boolean);
  if(autoTold.day!==day)autoTold={day,texts:new Set()};
  if(list.some(t=>!autoTold.texts.has(t)))msg(list.join(' · '));
  for(const t of list)autoTold.texts.add(t);
 };
 // 학생이 기다리지 않게 오늘 출석을 먼저 열고, 이어서 지난 수업의 결석을 정리한다.
 autoOpening=(async()=>{
  const now=await autoOpenAttendance(session).then(autoOpenSummary,e=>'오늘 출석 자동 열기를 하지 못했습니다. '+e.message);
  say(now);
  // 화면을 열 때 한 번, 앞서 끊긴 저장 때문에 오늘 자리가 어긋난 반을 맞춘다.
  if(!checkedSeats&&window.Academy&&session.staff.branch!=='본부'){checkedSeats=true;await api('class/settle',{branch:session.staff.branch}).catch(()=>{});}
  const past=await sweepAttendance(session).catch(e=>now.includes(e.message)?'':'지난 수업의 결석을 정리하지 못했습니다. '+e.message);
  say(now,past);
 })().finally(()=>{autoOpening=null;});
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)autoOpen();});
setInterval(()=>{if(!document.hidden)autoOpen();},5*60*1000);
async function reloadList(){people=await api('students');renderList();
 if(!$('home').hidden){showRosterLinks();quickMatches();window.ConsultView?.card();}
 window.SeasonView?.refresh();}
// 같은 내용이면 다시 그리지 않는다. 명단은 학생이 입실할 때마다 바뀌는데, 다시 그리면 키보드 위치와 스크롤을 잃는다.
const painted=new WeakMap();
function paint(box,html){if(painted.get(box)===html)return;painted.set(box,html);box.innerHTML=html;}
// 숨긴 학생은 찾아도 목록에 나오지 않는다. 기록이 사라진 것으로 알지 않게, 이름이 맞는 숨긴 학생이 있으면 어디 있는지 알려 준다.
const hiddenHint=list=>{const n=list.filter(ConsultPlan.hidden).length;return n?'<p class="note">숨긴 학생 중에 '+n+'명이 있습니다. <button type="button" class="mini-link" data-roster="hidden">숨김 목록 보기</button></p>':'';};
function renderList(){
 const term=$('search').value.toLowerCase(),branch=$('scope').value;
 const found=people.filter(r=>(branch==='전 분원'||r.branch===branch)&&(r.name+' '+r.id).toLowerCase().includes(term));
 // 휴원·퇴원 학생과 미등록으로 끝난 상담은 이름으로 찾을 때와 명부에서만 보인다.
 const list=found.filter(r=>r.id===s?.id||!ConsultPlan.hidden(r)&&(term||!['휴원','퇴원'].includes(r.status)&&ConsultPlan.stateOf(r)!=='미등록'));
 $('listCount').textContent='학생 '+list.length+'명';
 paint($('list'),list.map(r=>'<button class="student '+(s?.id===r.id?'sel':'')+'" data-person="'+esc(r.id)+'"><b>'+esc(r.name)+'</b><small>'+esc(r.branch)+' · '+esc(r.status)+' · '+esc(r.id)+'</small></button>').join('')+(term?hiddenHint(found.filter(r=>!list.includes(r))):'')||'<p class="note">검색 결과가 없습니다.</p>');
 window.RosterView?.refresh();
}
async function openStudent(id){const order=++selection;const v=await api('student?id='+encodeURIComponent(id));if(order!==selection)return;s=v;report=null;reportId=0;ticket=null;renderList();render();showStudents();}
function startIntake(){selection++;s=null;tab=0;studentStage=1;draftKey=crypto.randomUUID?crypto.randomUUID():String(Date.now())+Math.random();renderList();render();showStudents();$('intake').elements.namedItem('name').focus();}
function resources(){
 return '<section><h3>편입정보 · 경쟁률</h3><form id="lookup"><div class="grid">'+input('대학 또는 학과','q','search',s?.target||'','placeholder="가천대 경영"')+select('학년도','year',admissionYears)+select('전형','track',['일반','학사'],s?.track)+'</div><button>조회</button> '+link('https://jjsjb88-alt.github.io/transfer-rates-dashboard/','편입 통합검색 열기')+'</form><div id="matches"></div></section>';
}
function intakeView(){
 if(window.ConsultView)return (s?ConsultView.student():ConsultView.intake())+resources();
 if(!s)return '<section><form id="intake"><div class="grid">'+input('학생 이름','name','text','','required maxlength="50"')+select('상담 분원','branch',session.staff.branch==='본부'?session.branches:[session.staff.branch])+select('지원 전형','track',['미정','일반','학사'])+input('희망 대학·학과','target')+input('전화번호 뒷 4자리 <small>입실 확인용</small>','tail','text','','inputmode="numeric" maxlength="13" autocomplete="off"')+'</div><label>상담 내용<textarea name="note"></textarea></label><button class="primary">접수하고 학생번호 발급</button></form></section>'+resources();
 return '<section><h2>최초 상담</h2><p>'+esc(s.intake||'메모 없음')+'</p><small>'+esc(s.created.slice(0,10))+' 접수 · 희망 모집단위 '+esc(s.target||'미정')+'</small></section>'+resources();
}
function studentsView(){if(window.RosterView)return RosterView.student();
 return '<section><h2>수강 · 출결</h2><p>'+esc(s.branch)+' · '+esc(s.classroom||'반 미배정')+'</p>'+(permitted()?'<form id="enroll"><div class="grid">'+input('수강반','classroom','text',s.classroom,'required')+'</div><button>수강반 저장</button></form><form id="tail"><div class="grid">'+input('전화번호 뒷 4자리 <small>학생은 이름과 이 4자리로 입실</small>','tail','text',s.tail||'','inputmode="numeric" maxlength="13" autocomplete="off"')+'</div><button>입실 확인 저장</button></form>':'')+
 (permitted()&&s.status==='등록'?'<form id="att"><div class="grid">'+input('수업일','date','date',day(),'required')+input('수업','lesson','text',s.classroom,'required')+select('출결','state',['출석','지각','결석','보강'])+'</div><button>출결 기록</button></form>':'')+
 table(['수업일','수업','출결','분원'],s.attendance.map(a=>[esc(a.date),esc(a.lesson),esc(a.state),esc(a.branch)]))+'</section>'+
 (permitted()?'<section><form id="note"><label>다음 상담자에게 남길 메모<textarea name="note" required></textarea></label><button>메모 기록</button></form><details><summary>다른 분원으로 이관</summary><form id="transfer"><div class="grid">'+select('인계 분원','branch',session.branches.filter(b=>b!==s.branch))+input('새 반','classroom')+input('인계 사유','note','text','','required')+'</div><button>이관 저장</button></form></details></section>':'')+logView();}
function logView(){return '<section><h3>상담 · 변경 이력</h3><ul class="log">'+s.events.map(e=>'<li><strong>'+esc(e.category)+'</strong> '+esc(e.note)+'<br><small>'+esc(e.day.slice(0,16).replace('T',' '))+' · '+esc(e.branch)+' · '+esc(e.actor)+'</small></li>').join('')+'</ul></section>';}
function gradeForm(past){return '<form id="grade"><div class="grid">'+(past?'<input type="hidden" name="kind" value="기출">':select('평가 구분','kind',['데일리','주간','월간']))+input('응시일','date','date',day(),'required')+input('시험명','title','text','','required')+select('과목','subject',past?['영어','수학']:['어휘','영어','수학'])+(past?input('대학 공식명','school','text','','placeholder="세종대학교" required')+input('기출 학년도','year','number','2025','required'):'')+input('원점수','score','number','','required min="0" step="any"')+input('시험 만점','maximum','number','100','required min=".001" step="any"')+input('실측 백분위','percentile','number','','min="0" max="100" step="any"')+input('응시인원','population','number','','min="1"')+input('응시차수','attempt','number','1','min="1" required')+'</div><button class="primary">성적 저장</button></form>';}
function scoresView(past){
 const rows=s.grades.filter(g=>(g.kind==='기출')===past), can=permitted()&&s.status==='등록';
 const room=!past&&s.classroom?'<a class="link" href="./class.html?'+esc(new URLSearchParams({branch:s.branch,classroom:s.classroom}).toString())+'">'+esc(s.branch+' '+s.classroom)+' 출석부 · 어휘 데일리 열기</a>':'';
 let html='<section><div class="shelf-title"><h2>'+(past?'대학별 기출모의고사':'데일리 · 주간 · 월간')+'</h2>'+room+'</div>'+table(['시험일','구분 · 시험','과목','차수','원점수 / 만점','백분위 · 인원','출처'],rows.map(g=>[esc(g.date),esc(g.kind+' · '+(past?g.school+' '+g.year+' ':'')+g.title),esc(g.subject),g.attempt+'차','<strong>'+esc(g.score)+'</strong> / '+esc(g.maximum),showval(g.percentile)+' · '+showval(g.population),esc(g.origin)+(g.submitted?'<details><summary>제출·오답</summary>'+esc(g.submitted.slice(0,16).replace('T',' '))+' 제출<br>'+esc(g.wrong===null?'문항별 답안 미보관':g.wrong.join(', ')||'모두 정답')+'</details>':'')+
  (window.RosterView&&can&&g.origin!=='자동 채점'?'<button type="button" class="mini" data-regrade="'+s.grades.indexOf(g)+'">고치기</button>':'')]))+'</section>';
 if(!past&&window.ReviewView)html+=ReviewView.section(s);
 if(!can)return html+'<p class="note">소속 분원에서 수강등록 후 성적을 입력할 수 있습니다.</p>';
 if(past&&window.Academy)html+='<section>'+link(omr+'omr.html','기출 OMR 채점 열기 ↗')+'<p>채점 결과는 아래에 입력하거나 성적관리에서 CSV로 등록하세요.</p></section>';
 else if(past)html+='<section><h3>기출 OMR 연결</h3><form id="omr"><div class="grid">'+input('응시일','date','date',day(),'required')+input('OMR에 적힌 연락처 끝 4자리','tail','text','','pattern="[0-9]{4}" maxlength="4" required')+'<label>원본 엑셀<input name="file" type="file" accept=".xlsx,.xlsm,.xls" required></label></div><button>점수 대조</button></form><div id="preview"></div></section>';
 else html+='<section><form id="csv"><label>성적 가져오기 · 공통 성적표 CSV<input type="file" name="file" accept=".csv" required></label><button>가져오기</button> '+btn('양식 내려받기','template')+'</form>'+
 (session.dailyBranches.includes(s.branch)?'<details><summary>'+esc(s.branch)+' 데일리 출석부 연결</summary><form id="pilot">'+input('출석부 학생번호','external','number','','min="1" required')+'<button>출결·점수 동기화</button></form></details>':'')+'</section>';
 if(!past&&session.dailyBranches.includes(s.branch))html+='<section><details><summary>기존 분원 출석부 조회</summary><form id="classboard">'+input('수업일','date','date',day(),'required')+'<button>반 현황 조회</button></form><div id="boardrows"></div></details></section>';
 return html+'<section><details open><summary>성적 직접 입력</summary>'+gradeForm(past)+'</details></section>';
}
function placementView(){
 if(window.Academy)return '<section><h2>배치상담</h2><p>배치상담 전용 화면에서 판정을 조회하고, 지원 내역은 원서·결과에 기록하세요.</p>'+link(counseling+'full-2026.html','배치상담 열기 ↗')+'</section>';
 return '<section><h2>배치상담</h2><p class="note">실측 모의 백분위와 대학별 기출 원점수를 기존 풀버전으로 계산합니다. 데일리와 재시험은 학습 이력으로 남습니다.</p>'+
 (permitted()&&s.status==='등록'?btn('현재 성적으로 판정','calculate','primary'):'')+' '+link('https://jjsjb88-alt.github.io/eduwill-placement/','기존 배치상담 열기')+
 (s.reports.length?'<label>저장한 판정<select id="reportchoice">'+s.reports.map(r=>'<option value="'+r.id+'">'+esc(r.created.slice(0,16).replace('T',' '))+' · '+(r.revision===s.grade_rev?'현재 성적':'이후 성적 변경')+'</option>').join('')+'</select></label>':'')+'<div id="output"></div></section>'+
 '<section><h3>지원 · 결과</h3>'+table(['학교 · 학과','전형','판정','상태'],s.applications.map(a=>[esc(a.school+' '+a.department+' '+a.campus),esc(a.track),esc(a.band),esc(a.state)]))+'</section>';
}
async function readReport(id){
 const sid=s.id;reportId=id;const r=await api('report?id='+sid+'&report='+id);if(!s||s.id!==sid||tab!==4||reportId!==id)return;report=r;
 $('output').innerHTML='<p class="keyfig">영어 '+showval(r.english)+'　수학 '+showval(r.math)+'</p><p class="note">모의 '+r.mock+'건 · 기출 '+r.past+'건 · 계산 원본 '+esc(r.asof)+' · 모집단위 '+r.units.length+'건</p><div class="grid"><label>학교·학과 찾기<input id="unitq" placeholder="학교명 또는 학과"></label><label>판정<select id="band">'+options(['전체','안정','적정','도전'])+'</select></label></div><div id="unittable"></div>';
 $('unitq').oninput=drawUnits;$('band').onchange=drawUnits;drawUnits();
}
function drawUnits(){const q=$('unitq').value.trim();const band=$('band').value;units=report.units.filter(u=>(band==='전체'||u.band===band)&&(u.school+u.department+u.campus).includes(q));
 $('unittable').innerHTML='<p class="note">검색 결과 '+units.length+'건 · 최대 100건 표시</p>'+table(['학교 · 캠퍼스','학과 · 전형','판정','백분위 구간','지원 기록'],units.slice(0,100).map((u,i)=>[esc(u.school+' '+u.campus),esc(u.department+' · '+u.track+' · '+u.field),esc(u.band),u.low==null?'—':esc(u.low+' ~ '+u.high),permitted()?'<button data-unit="'+i+'">기록</button>':'조회']));}
function render(){
 $('profile').innerHTML=s?'<p class="note">'+esc(s.branch)+' · '+esc(s.classroom||'신규상담')+'</p><h1>'+esc(s.name)+'</h1><span class="pill">'+esc(s.status)+'</span>'+(ConsultPlan.hidden(s)?'<span class="pill">숨김</span>':'')+'<small>'+esc(s.id)+' · '+esc(s.track)+'편입</small>'+(!permitted()?'<p class="readonly">전 분원 공유 기록 · '+esc(s.branch)+' 분원이 수정합니다.</p>':''):'<h1>신규 상담 접수</h1>';
 $('tabs').innerHTML=!s?'':stages.map((v,i)=>'<button class="tab '+(tab===i?'sel':'')+'" data-tab="'+i+'" '+(!s&&i?'disabled':'')+'>'+v+'</button>').join('');
 $('panel').innerHTML=[intakeView,studentsView,()=>scoresView(false),()=>scoresView(true),placementView,applicationsView][tab]();
 if(window.Academy&&session.staff.branch!=='본부')$('transfer')?.closest('details').remove();
 if(tab===4&&s.reports.length){$('reportchoice').onchange=()=>readReport(+$('reportchoice').value).catch(e=>msg(e.message));readReport(+$('reportchoice').value).catch(e=>msg(e.message));}
}
function previewAdmissions(r){
 found=r.rows.map(row=>admissionRow(row,r.year,r.track));$('matches').innerHTML='<p class="note">'+r.year+'학년도 · '+r.track+' · '+r.total+'개 모집단위 (최대 100개 표시)</p>'+table(['대학·학과','모집','지원','경쟁률','자료 기준·출처',''],found.map((a,i)=>[admissionTitle(a),esc(admissionSeats(a)),showval(a.apps),showval(a.rate),esc(a.asof||'')+' '+link(a.guide,'요강')+(a.note?'<details><summary>전형 정보</summary>'+esc(a.note)+'</details>':''),!s||permitted()?'<button data-admit="'+i+'">상담에 기록</button>':'']));
}
function openDialog(html){$('dialogbody').innerHTML=html;$('dialog').showModal();}
function file64(file){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(',')[1]);r.onerror=rej;r.readAsDataURL(file);});}
function downloadTemplate(){const cols='학생번호,평가구분,응시일,시험명,과목,차수,학교,기출년도,원점수,만점,백분위,응시인원';const a=document.createElement('a');const u=URL.createObjectURL(new Blob(['\ufeff'+cols+'\r\n'],{type:'text/csv'}));a.href=u;a.download='전분원_성적양식.csv';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);}
$('new').onclick=()=>{if(!pending)startIntake();};$('search').oninput=renderList;
$('search').onkeydown=e=>{
 if(e.key==='Enter'&&!pending&&!e.isComposing&&$('list').querySelectorAll('.student').length===1)$('list').querySelector('.student').click();
};$('scope').onchange=renderList;
document.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b||pending)return;
 try{
 if(b.dataset.person){tab=studentStage;await openStudent(b.dataset.person);return;}
 if(b.dataset.tab!==undefined){tab=studentStage=+b.dataset.tab;render();showStudents();return;}
 if(b.dataset.admit!==undefined){const a=found[+b.dataset.admit],text=admissionMemo(a);
 if($('consult')){ConsultView.addNote(text);return;}
 if(s){await api('student',{student:s.id,action:'note',note:text});await openStudent(s.id);}else{const fields=$('intake').elements;fields.track.value=a.track;fields.namedItem('target').value=a.school+' '+a.major;fields.namedItem('note').value+=(fields.namedItem('note').value?'\n':'')+text;}msg('상담 내용에 반영했습니다.');return;}
 if(b.dataset.unit!==undefined){editApplication(units[+b.dataset.unit], reportId);return;}
 if(b.dataset.filing!==undefined){editApplication(s.applications[+b.dataset.filing]);return;}
 if(b.dataset.act==='add-filing'){editApplication();return;}
 if(b.dataset.regrade!==undefined){RosterView.regrade(s.grades[+b.dataset.regrade]);return;}
 if(b.dataset.act==='logout'){window.SeasonView?.forget();await api('logout',{});location.reload();return;}
 if(b.dataset.act==='template'){downloadTemplate();return;}
 if(b.dataset.act==='review-print'&&s){ReviewView.print([s]);return;}
 if(b.dataset.act==='review-copy'&&s){msg(await ReviewView.copy(ReviewView.messageFor(s))?'학생에게 보낼 복습 문구를 복사했습니다.':'복사하지 못했습니다. 다시 시도해 주세요.');return;}
 if(b.dataset.act==='calculate'){pending=true;b.disabled=true;msg('기존 풀버전으로 계산 중입니다.');await api('placement',{student:s.id});await openStudent(s.id);msg('판정 결과를 저장했습니다.');}
 if(b.dataset.act==='confirm-omr'){pending=true;const r=await api('omr-confirm',{student:s.id,token:ticket});await openStudent(s.id);msg(r.saved+'건을 반영했습니다.');}
 }catch(err){msg(err.message);}finally{pending=false;b.disabled=false;}
});
document.addEventListener('submit',async e=>{
 const f=e.target;if(f.method==='dialog')return;e.preventDefault();if(pending)return;
 if(f.id==='discover'){await searchLibrary();return;}
 pending=true;
 const data=formData(f),id=s?.id;
 try{
 switch(f.id){
 case 'login':await api('login',data);await boot();break;
 case 'registerMaterial':await saveMaterial(data);break;
 case 'intake':{const r=await api('intake',{...data,request:draftKey});await reloadList();tab=1;await openStudent(r.id);msg('신규상담을 등록했습니다.');break;}
 case 'lookup':previewAdmissions(await api('admissions?'+new URLSearchParams(data)));break;
 case 'consult':await ConsultView.save(f);break;
 case 'enroll':case 'att':case 'note':case 'transfer':case 'tail':case 'basic':{
   if(data.state!=='결석')delete data.reason;
   const r=await api('student',{...data,student:id,action:{att:'attendance',basic:'profile'}[f.id]||f.id});
   await reloadList();await openStudent(id);
   msg('학생 기록을 저장했습니다. '+(window.RosterView?.saved(r,f.id)||''));break;
 }
 case 'grade':await api('grade',{...data,student:id});await openStudent(id);msg('성적을 저장했습니다.');break;
 case 'csv':{const r=await api('import',{csv:await data.file.text()});await openStudent(id);msg(r.total+'행 대조 · 신규 '+r.saved+'건');break;}
 case 'pilot':{const r=await api('daily',{student:id,external:data.external});await openStudent(id);msg('출결과 점수를 대조했습니다. 신규 성적 '+r.saved+'건');break;}
 case 'classboard':{
   const r=await api('classroom?'+new URLSearchParams({branch:s.branch,date:data.date}));
   const count=state=>r.people.filter(row=>row.state===state).length;
   $('boardrows').innerHTML='<p>'+esc(r.title||'시험 개설 전')+(r.cutoff==null?'':' · 통과 '+r.cutoff+'점')+'</p><p>미응시 '+count('미응시')+'명 · 재시험 '+count('재시험')+'명</p>'+link(r.classroom,'교사용 출석부 · 어휘시험 열기')+table(['학생 · 출석부 번호','출결','어휘 데일리','점수'],r.people.map(row=>[esc(row.name)+' · '+row.external,row.attended?'출석':'미확인',esc(row.state),showval(row.score)]));break;
 }
 case 'omr':{if(data.file.size>15000000)throw Error('15MB 이하 파일을 선택하세요.');msg('OMR 시험지와 학생을 대조하고 있습니다.');const r=await api('omr',{student:id,date:data.date,tail:data.tail,filename:data.file.name,bytes:await file64(data.file)});ticket=r.token;$('preview').innerHTML=table(['학교','학년도','과목','원점수 / 만점'],r.items.map(x=>[esc(x.school),x.year,esc(x.subject),x.score+' / '+x.maximum]))+'<p class="note">학생 미연결 '+r.unmatched+'행 · 점수 또는 만점 미확인 '+r.unscored+'행</p>'+(ticket?btn('대조한 성적 반영','confirm-omr','primary'):'');msg('대조를 마쳤습니다.');break;}
 case 'application':{
   await api('application',{...filingDraft,...data,student:id});
   $('dialog').close();tab=studentStage=5;await openStudent(id);msg('지원 기록을 저장했습니다.');break;
 }
 }
 }catch(err){msg(err.message);}finally{pending=false;}
});
if(window.Academy){
 $('goRoster').hidden=false;
 $('goRoster').onclick=()=>{if(pending)return;selection++;s=null;chooseStudent(1);renderList();};
 window.addEventListener('academy-changed',async()=>{
   if(!session?.staff||pending)return;
   await reloadList();
   if(!s)return;
   const updated=people.find(p=>p.id===s.id);
   if(!updated){s=null;chooseStudent(1);return;}
   if(JSON.stringify(s)===JSON.stringify(updated))return;
   if($('dialog').open||$('panel').querySelector('form[data-edited]')){
     msg('기록이 변경됐습니다. 입력을 마친 뒤 학생을 다시 선택해 주세요.');return;
   }
   s=updated;render();
 });
 $('panel').addEventListener('input',e=>{if(e.target.form)e.target.form.dataset.edited='1';});
 const issue=sessionStorage.getItem('academy-issue');
 if(issue){sessionStorage.removeItem('academy-issue');msg(issue);}
}
// 뒤에 불러오는 명부·일정 스크립트까지 준비된 뒤에 시작한다(로그인 확인이 먼저 끝나면 첫 화면에서 빠진다).
const begin=()=>boot().catch(e=>{if(window.Academy){session={staff:null};bootForm();}msg(e.message);});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',begin);else begin();
