'use strict';
const pages='https://jjsjb88-alt.github.io/';
const analysis=pages+'Transfer_Analysis/';
const counseling=pages+'eduwill-placement/';
const omr='https://jbseo-commits.github.io/eduwill-omr/';
// 학년도가 바뀌면 여기 한 곳만 고친다. 첫 값이 모집인원표의 기준 학년도다.
const admissionYears=['2027','2026','2025'],currentYear=admissionYears[0];
const toolsByGroup={
  '입시·상담':[
    ['＋ 신규상담 접수','intake','notebook-pen'],
    ['모집요강 · 전형일정',counseling+'quotas/','calendar-days'],
    ['대학별 경쟁률',pages+'transfer-rates-dashboard/','chart-no-axes-column'],
    ['학교·학과 자료실',counseling+'reference-2026.html','library-big'],
    ['원서 접수·결과','filings','files']
  ],
  '수업·교무':[
    ['데일리 시험지 생성기','/api/daily-generator','file-text'],
    ['반 출석부 · 어휘 데일리','/class','calendar-check-2'],
    ['문제지 · 정답지','수업자료','book-copy'],
    ['강의운영현황 검증','/api/material-file?key=lectures','clipboard-check'],
    ['학생 화면 체험','./preview.html','eye']
  ],
  '기출·출제':[
    ['학교별 영어 출제분석',analysis+'english.html','book-open-text'],
    ['학교별 수학 출제분석',analysis+'math/','file-search'],
    ['기출 문제 · 해설집','문제·해설','folder-open'],
    ['학교별 연습세트','practice','list-checks'],
    ['기출 OMR 성적 반영','exams','scan-line']
  ],
  '성적·배치':[
    ['데일리 · 주간 · 월간 성적','grades','clipboard-list'],
    ['OMR 진단',omr+'omr.html','file-spreadsheet'],
    ['기출 누적 분석',omr+'cumulative.html','chart-no-axes-column'],
    ['기출 배치상담',counseling+'mini.html','award'],
    ['전 분원 배치상담',counseling+'full-2026.html','graduation-cap']
  ]
};
let library={rows:[],groups:[],tools:[]},category='전체',visible=20,studentStage=0;
let directorySchool='',admissions=[],admissionTrack='',expanded=false,searchSeq=0;
const normalize=value=>value.toLowerCase().replaceAll('대학교','대').replaceAll('여자대','여대')
  .replaceAll('한국외국어대','한국외대').replaceAll('식영','식품영양').replace(/\s+/g,'');
const icon=name=>'<svg class="ico" aria-hidden="true"><use href="./icons.svg#'+name+'"/></svg>';
function signInView(){
  const fields=session.demo?select('상담자','login',['시연부평','시연신촌']):
    input(window.Academy?'분원 아이디':'상담자 아이디','login','text','','required autocomplete="username"')+
    '<div class="password">'+input('비밀번호','password','password','','required autocomplete="current-password"')+'</div>';
  const reveal=session.demo?'':'<button type="button" id="reveal" aria-label="비밀번호 보기" aria-pressed="false">'+icon('eye')+'</button>';
  const sections=[
    ['입시정보',toolsByGroup['입시·상담'].slice(1,3)],
    ['기출분석',[['영어·수학 출제분석',analysis],['기출 누적 OMR',omr+'cumulative.html']]],
    ['배치상담',toolsByGroup['성적·배치'].slice(3)]
  ];
  return '<div class="entry"><div class="entry-main"><div class="brand"><strong>에듀윌</strong><span>편입</span></div>'+
    '<div class="entry-form"><h1>학사운영실</h1><p>'+(session.demo?'가상 학생 시연':'교직원 계정으로 로그인해 주세요.')+'</p>'+
    '<form id="login">'+fields+'<button type="submit" class="primary">'+(window.Academy?'로그인':'상담 시작')+'</button>'+reveal+'</form>'+
    (window.Academy?'<a class="try" href="./preview.html" target="_blank" rel="noopener">로그인 없이 학생 화면 체험하기'+icon('arrow-up-right')+'</a>':'')+'</div>'+
    '</div></div><nav class="openTools" aria-label="업무 바로가기"><div><h2>업무 바로가기</h2>'+
    sections.map(([title,links],i)=>'<div class="openShelf">'+
      '<h3><small aria-hidden="true">0'+(i+1)+'</small><span>'+title+'</span></h3><div>'+
      links.map(([label,url])=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+icon('arrow-up-right')+'</a>').join('')+
      '</div></div>').join('')+'</div></nav>';
}
function switchPage(home){
  $('diary').hidden=true;
  $('goDiary').classList.remove('active');
  $('home').hidden=!home;
  if(!home){$('quickStudent').value='';quickMatches();}
  $('workspace').hidden=home;
  $('goHome').classList.toggle('active',home);
  const isApplication=s?tab===5:studentStage===5;
  $('goStudents').classList.toggle('active',!home&&!isApplication);
  $('goApplications').classList.toggle('active',!home&&isApplication);
  window.scrollTo(0,0);
}
function showStudents(){switchPage(false);}
function chooseStudent(stage){
  studentStage=stage;
  if(s){tab=stage;render();}
  else if(stage===1&&window.RosterView){RosterView.show();showStudents();return;}
  else{
    $('profile').innerHTML='<h1>'+stages[stage]+'</h1>';
    $('tabs').innerHTML='';
    $('panel').innerHTML='<p>왼쪽 명단에서 학생을 선택하세요.</p>';
  }
  showStudents();
  $('search').focus();
}
function available(title,url){
  if(url==='./preview.html')return !!window.Academy;  // 체험 화면은 웹에만 있다
  return !url.startsWith('/api/material-file')||library.tools.includes(url.split('=')[1]);
}
function shortcut([title,url,glyph]){
  const label=(glyph?icon(glyph):'')+esc(title);
  if(window.Academy&&url==='/api/daily-generator')url=Academy.generator();
  if(/^(https:\/\/|\/api\/|\.\/)/.test(url))
    return '<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+label+icon('arrow-up-right')+'</a>';
  if(url==='/class')return '<a href="./class.html">'+label+'</a>';
  return '<button data-shortcut="'+esc(url)+'">'+label+'</button>';
}
function showRosterLinks(){
  const branch=session.staff.branch;
  const classes=new Map();
  for(const p of people){
    if(!p.classroom||p.status!=='등록'||(branch!=='본부'&&p.branch!==branch))continue;
    const query=new URLSearchParams({branch:p.branch,classroom:p.classroom}).toString();
    if(!classes.has(query))classes.set(query,{name:(branch==='본부'?p.branch+' ':'')+p.classroom,count:0,due:0});
    const room=classes.get(query);
    room.count++;
    if(window.ReviewPlan&&ReviewPlan.build(p.grades,day(),{days:1}).schedule[0].words.length)room.due++;
  }
  $('classLinks').innerHTML=[...classes].sort((a,b)=>a[1].name.localeCompare(b[1].name,'ko')).map(([q,r])=>
    '<a href="./class.html?'+esc(q)+'">'+icon('clipboard-check')+'<b>'+esc(r.name)+'</b><span>'+r.count+'명'+(r.due?' · 오늘 복습 '+r.due+'명':'')+'</span>'+icon('chevron-right')+'</a>').join('')||
    '<p class="note">학생관리에서 수강반을 지정하면 여기에 출석부가 표시됩니다.</p>';
}
function quickMatches(){
  const q=$('quickStudent').value.trim().toLowerCase();
  if(!q){$('quickMatches').replaceChildren();return;}
  const found=people.filter(p=>(p.name+' '+p.id).toLowerCase().includes(q));
  $('quickMatches').innerHTML=found.filter(p=>!ConsultPlan.hidden(p)).map(p=>'<button data-person="'+esc(p.id)+'"><b>'+esc(p.name)+'</b><span>'+
    esc([p.branch,p.classroom,p.id].filter(Boolean).join(' · '))+'</span></button>').join('')+hiddenHint(found)||'<p class="note" data-none>일치하는 학생이 없습니다.</p>';
  window.findDiaryStudents?.();
}
function showDirectory(schools,totals,track){
  const seats=n=>typeof n==='number'?n+'명':esc(n||'—');
  $('universities').innerHTML=schools.sort((a,b)=>a.localeCompare(b,'ko')).map(name=>{
    const row=totals?.[name]||{};
    const column=(track,count)=>'<td><button data-school="'+esc(name)+'" data-track="'+track+'" aria-label="'+
      esc(name)+' '+track+'편입 '+seats(count)+'">'+seats(count)+'</button></td>';
    return '<tr><th scope="row"><button data-school="'+esc(name)+'">'+esc(name)+'</button></th>'+
      column('일반',row.general)+column('학사',row.bachelor)+'<td>'+icon('chevron-right')+'</td></tr>';
  }).join('');
  $('examples').querySelector('h2').textContent=currentYear+'학년도 모집인원';
  $('schoolCount').textContent=track+'편입 · '+schools.length+'개 대학·캠퍼스';
  $('examples').hidden=!schools.length;
}
function populateShelf(){
  $('shortcuts').innerHTML=Object.entries(toolsByGroup).map(([name,tools])=>
    '<div><h3>'+name+'</h3>'+tools.filter(t=>available(...t)&&!['intake','filings','/class'].includes(t[1])).map(shortcut).join('')+'</div>').join('');
  const previous=$('period').value;
  const years=[...new Set([...admissionYears,...library.rows.map(x=>x.year).filter(Boolean)])].sort().reverse();
  $('period').innerHTML='<option value="">전체 연도</option>'+options(years,previous);
}
async function showHome(){
  selection++;
  switchPage(true);
  $('branchTitle').textContent=session.staff.branch+' 학사운영실';
  $('today').textContent=new Intl.DateTimeFormat('ko-KR',{year:'numeric',month:'long',day:'numeric',weekday:'long',timeZone:'Asia/Seoul'}).format(new Date());
  showRosterLinks();
  // 연락할 학생과 입시 일정은 자료실을 기다리지 않는다. 기다리는 동안 지난번에 보던 옛 내용이 남고, 누르던 단추가 바뀌어 클릭이 사라진다.
  window.ConsultView?.card();
  window.SeasonView?.card();
  $('results').textContent='자료를 불러오고 있습니다.';
  try{library=await api('materials');}catch(err){msg(err.message);}
  if(window.Academy)await Academy.calm();  // 바로가기를 누르고 있으면 뗀 뒤에 그린다
  if($('home').hidden)return;
  populateShelf();
  await searchLibrary();
}
function queryWords(){
  return $('term').value.trim().split(/\s+/).map(normalize).filter(Boolean);
}
function matches(text,words){
  const key=normalize(text);
  return words.every(w=>key.includes(w));
}
function drawLibrary(){
  const words=queryWords(),year=$('period').value;
  const filtering=words.length||year||category!=='전체';
  $('overview').hidden=!!words.length||category!=='전체'||(!!year&&year!==currentYear);
  $('examples').hidden=!$('universities').childElementCount;
  $('resetSearch').hidden=!filtering;
  $('resultHeading').textContent=filtering?'검색 결과':'공통 자료실';
  const all=library.rows.filter(row=>(!year||row.year===year)&&matches([row.year,row.title,row.category,row.branch,row.filename].join(' '),words));
  const list=category==='전체'?all:all.filter(row=>row.category===category);
  $('categories').innerHTML=['전체',...library.groups].map(name=>
    '<button data-group="'+name+'" aria-pressed="'+(name===category)+'">'+name+'</button>').join('');
  const groups={
    '입시정보':toolsByGroup['입시·상담'],
    '기출분석':toolsByGroup['기출·출제'].slice(0,2),
    '문제·해설':[['2022 기출 해설','https://jbseo-commits.github.io/eduwill-bupyeong-2022/'],['2023 기출 해설','https://jbseo-commits.github.io/eduwill-bupyeong-2022/2023/']],
    '수업자료':toolsByGroup['수업·교무'].slice(0,2),
    '모의고사':toolsByGroup['성적·배치'].slice(0,3).concat([['기출 OMR 성적 반영','exams']]),
    '배치상담':toolsByGroup['성적·배치'].slice(3).concat([['학생별 판정','placement'],['원서 접수·결과','filings']]),
    '분원운영':[toolsByGroup['수업·교무'][3],['반 출석부','/class'],['수강생 관리','students']]
  };
  const items=category==='전체'?(words.length?Object.values(toolsByGroup).flat():[]):groups[category]||[];
  const tools=items.filter(t=>available(...t)&&matches(t[0]+' '+(t[1].startsWith(omr)?'OMR':''),words));
  $('hitTools').innerHTML=tools.map(shortcut).join('');
  const showAdmissions=admissions.length&&['전체','입시정보'].includes(category);
  $('admissionHits').innerHTML=showAdmissions?admissionTable():'';
  const rows=list.slice(0,visible).map(item=>{
    const label=item.filename?'내려받기':'열기 ↗';
    const actions='<a href="'+esc(item.url)+'" target="_blank" rel="noopener noreferrer">'+label+'</a>'+
      (item.printUrl?link(item.printUrl,'A4 인쇄본'):'');
    return '<div class="publication"><small>'+esc(item.category)+'</small><span>'+esc(item.year||'')+'</span>'+
      '<strong>'+esc(item.title)+'</strong><small>'+esc(item.branch||item.type||'')+'</small><div>'+actions+'</div></div>';
  }).join('');
  $('results').innerHTML=rows?'<p class="note">자료 '+list.length+'건</p>'+rows:
    (showAdmissions||tools.length?'':filtering?'<p class="empty">일치하는 자료가 없습니다. 검색어나 학년도를 확인해 주세요.</p>':'<p class="empty">아직 공유된 자료가 없습니다. 자료 등록에서 분원과 공유할 링크를 추가하세요.</p>');
  $('more').hidden=list.length<=visible;
}
function admissionRow(row,year,track){
  const {name,tags,detail}=admissionLabels.describe(row.school,row.major,year,track);
  const note=admissionLabels.note(row.note);
  return {...row,year,track,major:name,tags,note:note||detail};
}
function admissionTitle(row){
  return esc(row.school+' '+row.major)+row.tags.map(tag=>
    '<span class="unit-tag'+(tag.includes('필수')?' required':'')+'">'+esc(tag)+'</span>').join('');
}
function admissionSeats(row){
  return row.seatText||(row.seats==null?'미공개':row.seats+'명');
}
function admissionMemo(row){
  return row.year+'학년도 '+row.track+'편입 '+[row.school+' '+row.major,...row.tags].join(' · ')+
    '\n모집 '+admissionSeats(row)+' · 경쟁률 '+(row.rate==null?'미공개':row.rate+' 대 1')+
    (row.asof?' · '+row.asof:'')+(row.guide?'\n모집요강 '+row.guide:'');
}
function admissionTable(){
  const body=admissions.slice(0,expanded?admissions.length:4).map((r,i)=>[
    esc(r.year),admissionTitle(r),esc(admissionSeats(r)),showval(r.apps),showval(r.rate),
    esc(r.asof)+' '+link(r.guide,'모집요강')+(r.note?'<details><summary>전형 정보</summary>'+esc(r.note)+'</details>':''),
    '<button data-consult="'+i+'">신규상담에 담기</button>']);
  return '<section><h3>'+admissionTrack+'편입 모집단위 <small>'+admissions.length+'건'+(admissions.length>=100?' · 연도별 최대 100건':'')+'</small></h3>'+
    table(['학년도','대학·학과','모집','지원','경쟁률','기준·출처','상담'],body)+
    (admissions.length>4?'<button id="expandAdmissions">'+(expanded?'접기':'조회 결과 더 보기')+'</button>':'')+'</section>';
}
async function searchLibrary(){
  const seq=++searchSeq;
  const period=$('period').value,track=$('route').value;
  const q=$('term').value.trim();
  visible=20;expanded=false;admissions=[];
  drawLibrary();
  const years=admissionYears.filter(year=>!period||year===period);
  // 업무 홈에서 부르던 자료가 늦게 실패해도, 그사이 옮겨 간 화면의 저장 알림을 덮지 않는다.
  const tell=err=>{if(seq===searchSeq&&!$('home').hidden)msg(err.message);};
  if(!q&&(!period||period===currentYear)&&category==='전체'){
    if(!$('universities').childElementCount)$('examples').hidden=true;
    try{
      const {schools,totals}=await api('admissions?'+new URLSearchParams({q,year:currentYear,track,directory:1}));
      if(seq!==searchSeq)return;
      showDirectory(schools,totals,track);
    }catch(err){tell(err);}
    return;
  }
  if(!['입시정보','전체'].includes(category))return;
  $('admissionHits').innerHTML='<p class="note" role="status">모집단위를 찾고 있습니다.</p>';
  $('results').querySelector('.empty')?.remove();
  try{
    const results=await Promise.allSettled(years.map(year=>api('admissions?'+new URLSearchParams({q,track,year}))));
    if(seq!==searchSeq)return;
    for(const result of results){
      if(result.status==='rejected'){tell(result.reason);continue;}
      const {rows,year}=result.value;
      const units=year===currentYear&&q===directorySchool&&q?rows.filter(r=>r.school===q):rows;
      admissions.push(...units.map(row=>admissionRow(row,year,track)));
    }
    admissionTrack=track;
    drawLibrary();
  }catch(err){tell(err);}
}
function addMaterial(){
  openDialog('<h2>공통 자료 등록</h2><p class="note">'+(session.demo?'시연용 자료실':'전 분원 교직원 공유')+'</p>'+
    '<form id="registerMaterial">'+input('자료명','title','text','','required maxlength="140" placeholder="예) 가천대 12월 모의고사 해설"')+
    '<div class="grid">'+select('분류','category',library.groups,category)+input('연도 (선택)','year','number',$('period').value,'min="2000" max="2099"')+'</div>'+
    input('자료 링크','url','url','','placeholder="https://…"')+
    (window.Academy?'<p class="note">교직원에게 공유한 드라이브 자료의 https 주소를 입력하세요.</p>':'<label>또는 파일 첨부 (12MB 이하)<input type="file" name="file" accept=".pdf,.png,.jpg,.jpeg,.docx,.pptx,.hwp,.hwpx,.xlsx,.xls,.csv"></label>')+
    '<button class="primary">자료 등록</button></form>');
}
async function saveMaterial(data){
  const file=data.file||{name:'',size:0};
  if(file.size>12000000)throw Error('12MB 이하의 자료를 선택하세요.');
  const result=await api('materials',{title:data.title,category:data.category,year:data.year,url:data.url,
    filename:file.name,bytes:file.size?await file64(file):''});
  $('dialog').close();
  $('discover').reset();category='전체';
  await showHome();
  msg(result.saved?'공통 자료실에 등록했습니다.':'이미 등록된 파일 또는 주소입니다.');
}
function libraryEvents(){
  const compact=matchMedia('(max-width:960px)');
  const setMenu=()=>{$('tool-menu').open=!compact.matches;};
  setMenu();
  compact.addEventListener('change',setMenu);
  $('signin').onclick=e=>{
    const b=e.target.closest('#reveal');
    if(!b)return;
    const input=$('login').elements.password;
    const showing=input.type==='password';
    input.type=showing?'text':'password';
    b.setAttribute('aria-pressed',showing);
    b.innerHTML=icon(showing?'eye-off':'eye');
  };
  $('quickStudent').oninput=quickMatches;
  $('quickStudent').onkeydown=e=>{
    if(e.key==='Enter'&&!e.isComposing&&$('quickMatches').querySelectorAll('button').length===1)$('quickMatches').querySelector('button').click();
    if(e.key==='Escape'){e.stopPropagation();e.currentTarget.value='';quickMatches();}
  };
  $('goHome').onclick=()=>{if(!pending){if(!$('home').hidden)$('resetSearch').click();else showHome();}};
  $('goStudents').onclick=()=>{if(!pending)chooseStudent(1);};
  $('more').onclick=()=>{visible+=40;drawLibrary();};
  $('addMaterial').onclick=addMaterial;
  $('resetSearch').onclick=()=>{
    const track=$('route').value;
    $('discover').reset();$('route').value=track;category='전체';searchLibrary();$('term').focus();
  };
  $('period').onchange=$('route').onchange=searchLibrary;
  let timer;
  $('term').oninput=()=>{directorySchool='';clearTimeout(timer);searchSeq++;timer=setTimeout(searchLibrary,220);};
  $('discover').addEventListener('submit',()=>clearTimeout(timer));
  document.addEventListener('keydown',e=>{
    if($('home').hidden||$('dialog').open||e.isComposing||e.ctrlKey||e.metaKey||e.altKey)return;
    if(e.key==='/'&&!e.target.matches('input,select,textarea')){e.preventDefault();$('term').select();}
    if(e.key==='Escape'&&!$('resetSearch').hidden){e.preventDefault();$('resetSearch').click();}
  });
  $('home').addEventListener('click',e=>{
    const b=e.target.closest('button')||e.target.closest('#universities tr')?.querySelector('button');
    if(!b||pending)return;
    if(b.dataset.person){
      studentStage=1;
      $('search').value='';
      $('scope').selectedIndex=0;
      return;
    }
    const {group,shortcut:action,consult}=b.dataset;
    if(action&&compact.matches)$('tool-menu').open=false;
    if(group){category=group;searchLibrary();}
    if(b.dataset.school){
      clearTimeout(timer);
      directorySchool=b.dataset.school;
      if(b.dataset.track)$('route').value=b.dataset.track;
      $('term').value=directorySchool;$('period').value=currentYear;category='전체';searchLibrary();
      $('term').focus();$('term').setSelectionRange(directorySchool.length,directorySchool.length);
    }
    if(b.id==='expandAdmissions'){expanded=!expanded;drawLibrary();}
    if(action==='intake')startIntake();
    else if(['students','grades','exams','placement','filings'].includes(action))
      chooseStudent({students:1,grades:2,exams:3,placement:4,filings:5}[action]);
    else if(action){
      $('discover').reset();
      category=action==='practice'?'기출분석':action;
      if(action==='practice')$('term').value='연습세트';
      searchLibrary();
    }
    if(consult!==undefined){
      const row=admissions[+consult];
      startIntake();
      const fields=$('intake').elements;
      fields.track.value=admissionTrack;
      $('lookup').elements.q.value=row.school;
      fields.target.value=row.school+' '+row.major;
      $('lookup').elements.track.value=admissionTrack;
      $('lookup').elements.year.value=row.year;
      fields.note.value=admissionMemo(row);
      fields.namedItem('name').focus();
    }
  });
}
document.addEventListener('DOMContentLoaded',libraryEvents);
