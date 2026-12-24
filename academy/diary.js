'use strict';
(()=>{
  const groups=[
    ['접수 시작','원접'],['접수 마감','원마'],['서류','서접 서마 서확 서류확인 학계'],
    ['고사장','고사장'],['필기','필기'],['실기','실기'],['면접','면접'],
    ['합격 발표','1단계 2단계 최초합 추가합'],['등록·납부','등록 전형료 환불'],['기타','요강 원확']
  ];
  const labels={'원접':'접수 시작','원마':'접수 마감','서접':'서류 시작','서마':'서류 마감','서확':'서류 확인','학계':'학업계획서 마감','고사장':'고사장 공개',
    '1단계':'1단계 발표','2단계':'2단계 발표','최초합':'최초 합격','추가합':'충원 합격','원확':'접수 확인','요강':'요강 공고'};
  const code=t=>{
    const i=groups.findIndex(([,tokens])=>tokens.split(' ').includes(t));
    return i<0?groups.length-1:i;
  };
  const norm=s=>s.toLowerCase().replaceAll('대학교','대').replaceAll('여자대','여대').replace(/[\s()]/g,'');
  const pad=n=>String(n).padStart(2,'0');
  // N학년도 편입 일정은 하반기(7~12월)가 N-1년, 상반기(1~6월)가 N년이다.
  const dateKey=(year,m,d)=>(m>=7?year-1:year)+'-'+pad(m)+'-'+pad(d);
  const stamp=d=>d.slice(5,7)+'.'+d.slice(-2)+' ('+'일월화수목금토'[new Date(d+'T12:00:00').getDay()]+')';
  const parse=rows=>{
    const entries=[],dates=[];
    let week;
    const year=Number(String(rows[0][0]).match(/(20\d\d)학년도/)?.[1]);
    if(!year)throw Error();
    for(const [i,row] of rows.entries()){
      if(i<5)continue;
      if(/^\d+월\s*\d+일$/.test(row[0])){
        week=Array.from({length:7},(_,j)=>{
          const [,m,d]=row[j*3].match(/^(\d+)월\s*(\d+)일$/);
          const key=dateKey(year,+m,+d);
          if(new Date(key+'T12:00:00').getDay()!==j||dates.includes(key))throw Error();
          dates.push(key);
          return key;
        });
        continue;
      }
      for(let c=0;c<21;c+=3){
        const [a,b,v]=row.slice(c,c+3);
        if(!a&&!b&&!v)continue;
        if(!a||!v||!week||v.length>1000)throw Error();
        const [name,...rest]=v.split(/\n/);
        const tags=[a,b].filter(Boolean);
        entries.push({date:week[c/3],tags,name,detail:rest.join('\n'),cell:String.fromCharCode(67+c)+(i+1)});
      }
    }
    if(!entries.length)throw Error();
    return {entries:entries.sort((a,b)=>a.date.localeCompare(b.date)),dates,basis:rows[1][0].split('·')[0].trim()};
  };
  const panel=$('diary');
  let snapshot,events=[],dates=[],chosen=day(),source,active=new Set(),favorites=new Set(),view='month',myOnly=false;
  const studentView=Boolean(window.studentCalendar);
  let shared=null;
  const storage=()=>studentView?'student-diary-2027':'diary-2027:'+session.staff.branch+':'+session.staff.login;
  let current=null,schedule=null,connectionNote='',unsubscribe=null,request=0,basis='';
  const labelStudent=p=>[p.branch,p.tail?'끝 '+p.tail:''].filter(Boolean).join(' · ');
  const cleanName=s=>s.normalize('NFKC').toLowerCase().replace(/\s/g,'');
  function stopStudent(){
    request++;unsubscribe?.();unsubscribe=null;current=null;connectionNote='';
    $('shareResult')?.replaceChildren();
  }
  function openRecord(person){
    if(!person)return;
    if(panel.hidden)showDiary();
    stopStudent();
    const id=request;
    $('scheduleName').value=person.name;$('scheduleMatches').replaceChildren();
    $('findSchool').value='';myOnly=false;active.clear();view='month';chosen=day();
    connectionNote='지원 확정 기록을 확인하고 있습니다.';draw();
    unsubscribe=Academy.diary.watch(person.id,choices=>{
      if(id!==request)return;
      const first=!current;
      current={...person,choices};
      connectionNote='';draw(true,first);
    },()=>{
      if(id!==request)return;
      stopStudent();connectionNote='지원 기록 조회 실패 · 분원 권한과 네트워크를 확인하세요.';draw();
    });
  }
  async function findStudents(input,box,home=false){
    if(!window.Academy?.diary)return;
    const term=cleanName(input.value);
    if(!home)box.replaceChildren();
    if(!term)return;
    const marker=String((+box.dataset.lookup||0)+1);box.dataset.lookup=marker;
    try{
      const directory=await Academy.diary.roster();
      if(cleanName(input.value)!==term||box.dataset.lookup!==marker)return;
      const found=directory.filter(p=>cleanName(p.name).includes(term));
      const exact=found.filter(p=>cleanName(p.name)===term);
      if(!home&&exact.length===1){
        openRecord(exact[0]);return;
      }
      if(home&&found.length)box.querySelector('[data-none]')?.remove();  // 숨긴 학생이 있다는 안내는 남긴다
      for(const p of found.slice(0,12)){
        const button=document.createElement('button');button.type='button';
        button.innerHTML='<b>'+esc(p.name)+'</b><span>'+esc(labelStudent(p))+' · 지원 일정</span>';
        button.onclick=()=>openRecord(p);box.append(button);
      }
      if(!home&&!found.length)box.textContent='일치하는 학생이 없습니다.';
    }catch{box.append('지원 명단에 연결하지 못했습니다. 다시 검색해 주세요.');}
  }
  window.findDiaryStudents=()=>findStudents($('quickStudent'),$('quickMatches'),true);
  function setupSearch(){
    const input=$('scheduleName'),box=$('scheduleMatches');
    const search=()=>{
      if(current||unsubscribe){stopStudent();draw();}
      findStudents(input,box);
    };
    input.oninput=e=>{if(!e.isComposing)search();};
    input.oncompositionend=search;
    input.onkeydown=e=>{
      if(e.isComposing)return;
      if(e.key==='Enter'&&box.childElementCount===1)box.firstElementChild.click();
      if(e.key==='Escape'){input.value='';search();}
    };
  }
  async function sendSchedule(action){
    if(!current||!events.length)return;
    if(action==='revoke'&&!confirm('기존 링크로는 더 이상 일정을 볼 수 없습니다. 링크를 해제할까요?'))return;
    const id=request,output=$('shareResult');
    output.textContent='처리 중…';
    try{
      const url=await Academy.diary.share(current.id,action,{basis,events:events.map(({date,tags,name,detail})=>({date,tags,name,detail}))});
      if(id!==request)return;
      if(!url){output.textContent='기존 학생용 링크를 해제했습니다.';return;}
      let copied=false;
      try{await navigator.clipboard.writeText(url);copied=true;}catch{}
      if(id!==request)return;
      output.innerHTML='<span>'+(copied?'링크를 복사했습니다.':'링크를 선택해 복사하세요.')+
        ' 링크를 받은 사람은 일정을 볼 수 있으니 학생 본인에게만 보내 주세요.</span><input readonly aria-label="학생용 일정 링크"><a target="_blank" rel="noopener noreferrer">학생 화면 ↗</a>';
      const field=output.querySelector('input');
      field.value=url;field.onclick=()=>field.select();output.querySelector('a').href=url;
      if(!copied)field.select();
    }catch{if(id===request)output.textContent='처리하지 못했습니다. 지원 기록과 연결 상태를 확인한 뒤 다시 시도하세요.';}
  }
  const levelName=['','이동 시간 확인','시간·대상 확인','시험 시간 겹침'];
  function summary(){
    const area=$('studentAgenda');
    if(studentView){
      const warnings=[...(shared?.warnings||[])].sort((a,b)=>b[1].level-a[1].level);
      area.hidden=!warnings.length&&!shared?.missing?.length;
      area.innerHTML=(shared?.missing?.length?'<p>일정 확인 필요 · '+esc(shared.missing.join(', '))+'</p>':'')+
        '<div class="exam-alerts">'+warnings.map(([date,w])=>
          '<button data-warning="'+date+'" data-level="'+w.level+'" aria-pressed="'+(chosen===date)+'"><b>'+stamp(date)+'　'+levelName[w.level]+'</b><span>'+
          esc(w.overlaps.length?w.overlaps.join(' / '):w.names.join(' · '))+'</span></button>').join('')+'</div>';
      return;
    }
    if(!window.Academy){area.hidden=true;return;}
    if(!current){
      area.textContent=connectionNote||'배치상담에 등록된 이름을 검색하세요. 동명이인은 분원과 연락처 끝자리를 확인하세요.';
      return;
    }
    const {rows,warnings,missing}=schedule;
    const count=new Set(rows.map(r=>r.school)).size;
    const label=r=>[r.school,r.campus,r.department,r.track].filter(Boolean).join(' · ');
    const alerts=[...warnings].sort((a,b)=>b[1].level-a[1].level);
    area.innerHTML='<div class="student-title"><strong>'+esc(current.name)+'</strong><span>'+esc(labelStudent(current))+
      ' · 지원 확정 '+count+'개교 '+rows.length+'건</span><button id="shareStudent" class="primary" '+(rows.length&&events.length?'':'disabled')+'>학생용 링크 복사</button><button id="revokeStudent">링크 해제</button><button id="unlinkStudent">전체 대학으로</button></div>'+
      (rows.length?'<details><summary>지원 학과 보기</summary>'+rows.map(r=>'<div>'+esc(label(r))+'</div>').join('')+'</details>':'')+
      (missing.length&&events.length?'<p>일정 미연결 · '+esc(missing.map(label).join(', '))+'</p>':'')+
      (alerts.length?'<div class="exam-alerts">'+alerts.map(([date,w])=>
        '<button data-warning="'+date+'" data-level="'+w.level+'" aria-pressed="'+(view==='month'&&chosen===date)+'"><b>'+stamp(date)+'　'+levelName[w.level]+'</b><span>'+
        esc(w.overlaps.length?w.overlaps.join(' / '):w.names.join(' · '))+'</span></button>').join('')+'</div>':'');
  }
  const shell=()=>`<div class="page-head"><h1>스마트 다이어리</h1><a id="sheetLink" target="_blank" rel="noopener noreferrer">원본 시트 ↗</a><button id="reloadDiary">새로고침</button></div>
    <div id="diaryMode" class="roster-groups" role="group" aria-label="보기" ${window.SeasonView?'':'hidden'}><button type="button" data-mode="all" aria-pressed="true">대학 일정</button><button type="button" data-mode="branch" aria-pressed="false">우리 분원 학생</button></div>
    <div id="season" hidden></div><div id="diaryAll">
    <div id="studentSearch" ${window.Academy?'':'hidden'}><label>지원 일정<input type="search" id="scheduleName" autocomplete="off" placeholder="학생 이름 검색"></label><div id="scheduleMatches"></div></div>
    <div id="studentAgenda" aria-live="polite"></div><div id="shareResult" role="status"></div>
    <div class="agenda-bar"><div class="views"><button data-view="month">월별</button><button data-view="list">전체 일정</button></div>
      <div id="monthBar"><button data-step="-1" aria-label="이전 달">‹</button><strong id="whichMonth"></strong><button data-step="1" aria-label="다음 달">›</button><button id="toToday">오늘</button></div>
      <input type="search" id="findSchool" placeholder="대학·캠퍼스 검색" aria-label="대학·캠퍼스 검색">
      <button id="mySchools">☆ 관심 대학</button></div>
    <div id="types"><button data-kind="all">전체</button>${groups.map(([name],i)=>'<button data-kind="'+i+'">'+name+'</button>').join('')}</div>
    <div class="agenda-status"><span id="agendaCount" role="status"></span><span id="sourceState"></span></div>
    <div class="diary-body"><div id="monthGrid"></div><div id="agenda" aria-label="상세 일정"></div></div></div>`;
  const chip=t=>'<span class="event-code" data-kind="'+code(t)+'">'+esc(labels[t]||t)+'</span>';
  function item(e){
    const favorite=favorites.has(e.name);
    const info=e.applications?.map(r=>{
      const test=e.tests.find(x=>x.row===r);
      return esc([r.department,r.field,r.track].filter(Boolean).join(' · '))+
        (test?.range?'　<b>'+DiaryExams.span(test.range)+'</b>':test&&!e.level?'　시간·대상 확인':'');
    }).join('<br>')||e.times?.map(esc).join(' / ');
    return '<article><div><button data-star="'+esc(e.name)+'" aria-pressed="'+favorite+'" aria-label="'+esc(e.name)+' 관심 대학">'+(favorite?'★':'☆')+'</button><b>'+esc(e.name)+'</b>'+(studentView?'':'<a target="_blank" rel="noopener noreferrer" aria-label="원본 '+e.cell+'" href="'+source+'&range='+e.cell+'">'+e.cell+' ↗</a>')+'</div>'+
      e.tags.map(chip).join('')+(e.level?'<strong class="exam-label" data-level="'+e.level+'">'+levelName[e.level]+'</strong>':'')+
      (info?'<div class="my-unit">'+info+'</div>':'')+(e.detail?'<p>'+esc(e.detail)+'</p>':'')+'</article>';
  }
  function draw(reselect=false,focusExam=false){
    schedule=current?DiaryExams.plan(events,current.choices):shared;
    if(!events.length){summary();return;}
    if(focusExam&&schedule?.warnings.size)chosen=[...schedule.warnings].sort((a,b)=>b[1].level-a[1].level)[0][0];
    const term=norm($('findSchool').value);
    const matched=(schedule?.items??events).filter(e=>(!myOnly||favorites.has(e.name))&&norm(e.name).includes(term)&&(!active.size||e.tags.some(t=>active.has(code(t)))));
    const byDate=new Map();
    for(const e of matched){
      if(!byDate.has(e.date))byDate.set(e.date,[]);
      byDate.get(e.date).push(e);
    }
    const month=view==='month';
    if(reselect&&!byDate.has(chosen)&&matched.length){
      chosen=matched.find(e=>e.date.startsWith(chosen.slice(0,7)))?.date||matched[0].date;
    }
    summary();
    const ym=chosen.slice(0,7);
    const here=matched.filter(e=>e.date.startsWith(ym));
    const months=[...new Set(dates.map(d=>d.slice(0,7)))];
    $('whichMonth').textContent=ym.replace('-','.');
    $('monthBar').hidden=!month;
    for(const b of panel.querySelectorAll('[data-step]'))b.disabled=!months[months.indexOf(ym)+Number(b.dataset.step)];
    $('toToday').disabled=!months.includes(day().slice(0,7));
    for(const b of panel.querySelectorAll('[data-view]'))b.setAttribute('aria-pressed',b.dataset.view===view);
    for(const b of $('types').children)b.setAttribute('aria-pressed',b.dataset.kind==='all'?!active.size:active.has(+b.dataset.kind));
    $('mySchools').setAttribute('aria-pressed',myOnly);
    $('mySchools').textContent=(myOnly?'★':'☆')+' 관심 대학 '+favorites.size;
    $('agendaCount').textContent=(month?'이번 달 '+here.length+'건  ·  ':'')+'전체 기간 '+matched.length+'건';
    $('monthGrid').hidden=!month;
    const [y,m]=ym.split('-').map(Number);
    const start=new Date(y,m-1,1).getDay();
    const n=new Date(y,m,0).getDate();
    $('monthGrid').innerHTML=month?[...'일월화수목금토'].map(s=>'<b>'+s+'</b>').join('')+Array.from({length:Math.ceil((start+n)/7)*7},(_,i)=>{
      const d=i-start+1;
      if(d<1||d>n)return '<span></span>';
      const key=ym+'-'+pad(d),list=byDate.get(key)||[];
      const rows=list.slice(0,2).map(e=>{
        const tag=e.tags.find(t=>active.has(code(t)))||e.tags[0];
        return '<span class="snippet" data-kind="'+code(tag)+'">'+esc(e.name)+'</span>';
      }).join('');
      const warning=list.some(e=>e.level)&&schedule?.warnings.get(key);
      return '<button '+(warning?'data-level="'+warning.level+'" ':'')+'data-date="'+key+'" aria-pressed="'+(key===chosen)+'" aria-label="'+stamp(key)+' '+list.length+'건'+(warning?' '+levelName[warning.level]:'')+'"'+(key===day()?' aria-current="date"':'')+'><span>'+d+'</span>'+(warning?'<strong class="day-warning">'+levelName[warning.level]+'</strong>':'')+(list.length?'<small>'+list.length+'건</small>':'')+rows+(list.length>2?'<em>+'+(list.length-2)+'건</em>':'')+'</button>';
    }).join(''):'';
    const pane=$('agenda');
    const visible=month?[[chosen,byDate.get(chosen)||[]]]:[...byDate];
    const none=current&&!current.choices.length?'이 학생의 지원 확정 기록이 없습니다.':myOnly&&!favorites.size?'일정에서 별표를 눌러 이 브라우저에 관심 대학을 저장하세요.':!month||dates.includes(chosen)?'조건에 맞는 일정이 없습니다.':'원본 달력 범위 밖입니다.';
    pane.innerHTML=visible.map(([d,items])=>'<h2>'+stamp(d)+' <small>'+items.length+'건</small></h2>'+items.map(item).join('')).join('')+
      (!visible.length||!visible[0][1].length?'<p class="note">'+none+'</p>':'');
  }
  // 원본 시트를 읽고, 안 되면 저장본을 쓴다. 우리 분원 학생 화면·업무 홈·학생 원서 화면도 같은 일정을 쓴다(10분 동안 다시 읽지 않음).
  let calendar=null;
  function loadCalendar(fresh=false){
    if(!fresh&&calendar&&Date.now()-calendar.at<600000)return calendar.work;
    const work=(async()=>{
      snapshot??=await api('diary');
      try{
        const res=await fetch('https://docs.google.com/spreadsheets/d/'+snapshot.id+'/gviz/tq?headers=0&range=A1:U400&tqx=out:json&gid='+snapshot.gid,{credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(7000)});
        const raw=await res.text();
        if(!res.ok)throw Error();
        const table=JSON.parse(raw.slice(raw.indexOf('{'),raw.lastIndexOf('}')+1)).table;
        return {result:parse(table.rows.map(r=>Array.from({length:21},(_,i)=>String(r.c[i]?.f??r.c[i]?.v??'').trim()))),live:true};
      }catch{return {result:parse(snapshot.rows),live:false};}
    })();
    calendar={at:Date.now(),work};
    work.catch(()=>{if(calendar?.work===work)calendar=null;});
    return work;
  }
  async function sync(){
    if(studentView){
      if($('reloadDiary').disabled)return;
      $('reloadDiary').disabled=true;
      try{
        const data=await window.studentCalendar();
        if(data.error)throw data.error;
        const first=!events.length;
        events=data.events;dates=[...new Set(events.map(e=>e.date))];
        shared={items:events,warnings:new Map(data.warnings),missing:data.missing};
        if(first&&events.length&&!dates.includes(chosen))chosen=dates.find(d=>d>=day())||dates.at(-1);
        $('sourceState').textContent=(data.basis||'')+(location.hash?' · 개인 일정':'');
        if(events.length)draw(first,first);else clearCalendar('지원 확정 일정이 없습니다.');
      }catch(error){clearCalendar(typeof error==='string'?error:'일정을 불러오지 못했습니다. 새로고침해 주세요.');}
      finally{$('reloadDiary').disabled=false;}
      return;
    }
    $('reloadDiary').disabled=true;
    $('sourceState').textContent='일정 확인 중…';
    try{
      const {result,live}=await loadCalendar(true);
      source='https://docs.google.com/spreadsheets/d/'+snapshot.id+'/edit#gid='+snapshot.gid;
      $('sheetLink').href=source;
      if(!live&&events.length){$('sourceState').textContent='갱신 실패 · 이전 조회 유지';return;}
      $('sourceState').textContent=live?'시트 조회 '+new Date().toLocaleTimeString('ko-KR',{timeZone:'Asia/Seoul',hour:'2-digit',minute:'2-digit'}):'시트 연결 실패 · '+snapshot.checked+' 저장본';
      if(result.basis)$('sourceState').textContent='원본 표기 '+result.basis+' · '+$('sourceState').textContent;
      const hadEvents=events.length>0;
      basis=result.basis;events=result.entries;dates=result.dates;
      if(!dates.includes(chosen))chosen=events[0].date;
      draw(!!current,!!current&&!hadEvents);
    }catch{$('sourceState').textContent='일정을 불러오지 못했습니다. 다시 시도해 주세요.';}
    finally{$('reloadDiary').disabled=false;}
  }
  function clearCalendar(text){
    shared=null;events=[];dates=[];
    for(const id of ['studentAgenda','agendaCount','agenda','monthGrid','whichMonth'])$(id).replaceChildren();
    $('sourceState').textContent=text;
  }
  function showDiary(){
    selection++;
    $('home').hidden=$('workspace').hidden=true;
    panel.hidden=false;
    for(const el of $('sections').children)el.classList.toggle('active',el.id==='goDiary');
    if(!panel.children.length){
      panel.innerHTML=shell();setupSearch();
      summary();
      try{favorites=new Set(JSON.parse(localStorage.getItem(storage())||'[]'));}catch{}
      $('findSchool').oninput=()=>draw(true);
    }
    window.scrollTo(0,0);
    if(!$('reloadDiary').disabled)sync();
  }
  if(studentView){
    panel.innerHTML=shell();
    for(const id of ['sheetLink','studentSearch','shareResult','diaryMode','season'])$(id).remove();
    try{favorites=new Set(JSON.parse(localStorage.getItem(storage())||'[]'));}catch{}
    $('findSchool').oninput=()=>draw(true);
    document.addEventListener('visibilitychange',()=>{if(!document.hidden&&location.hash)sync();});
    sync();
  }else{
    $('goDiary').onclick=()=>{if(!pending)showDiary();};
    window.diaryEvents=async()=>(await loadCalendar()).result;
    window.openSeason=()=>{showDiary();setMode('branch');};
    window.openDiaryStudent=person=>{setMode('all');openRecord(person);};
  }
  function setMode(name){
    for(const b of $('diaryMode').children)b.setAttribute('aria-pressed',b.dataset.mode===name);
    $('season').hidden=name!=='branch';$('diaryAll').hidden=name==='branch';
    if(name==='branch')SeasonView.open();
  }
  if(!studentView)window.openLinkedDiary=()=>{
    showDiary();
    const parent=window.opener;
    history.replaceState(null,'',location.pathname);
    if(!parent)return;
    const receive=async e=>{
      if(e.origin!==location.origin||e.source!==parent||e.data?.type!=='placement-student')return;
      window.removeEventListener('message',receive);
      const id=request;
      try{
        const person=(await Academy.diary.roster()).find(p=>p.id===e.data.id);
        if(id!==request)return;
        if(person)openRecord(person);else msg('담당 분원 학생만 볼 수 있습니다.');
      }catch{msg('학생 이름을 다시 검색하세요.');}
    };
    window.addEventListener('message',receive);
    parent.postMessage({type:'diary-ready'},location.origin);
  };
  panel.onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.dataset.mode){setMode(b.dataset.mode);return;}
    if(b.closest('#season'))return;  // season.js가 처리한다
    if(b.id==='shareStudent'){sendSchedule('share');return;}
    if(b.id==='revokeStudent'){sendSchedule('revoke');return;}
    if(b.id==='unlinkStudent'){
      stopStudent();$('scheduleName').value='';$('scheduleMatches').replaceChildren();
      $('findSchool').value='';active.clear();myOnly=false;draw();return;
    }
    if(b.dataset.warning){
      view='month';chosen=b.dataset.warning;active.clear();myOnly=false;$('findSchool').value='';
      draw();$('agenda').scrollTop=0;
      if(matchMedia('(max-width:850px)').matches)$('agenda').scrollIntoView();
      return;
    }
    if(b.id==='reloadDiary'){sync();return;}
    if(!events.length)return;
    const {view:mode,kind,step,date,star}=b.dataset;
    if(star){
      if(favorites.has(star))favorites.delete(star);else favorites.add(star);
      try{localStorage.setItem(storage(),JSON.stringify([...favorites]));}catch{msg('이 브라우저에서 관심 대학을 저장할 수 없습니다.');}
    }
    if(mode)view=mode;
    if(b.id==='mySchools')myOnly=!myOnly;
    if(kind==='all')active.clear();
    else if(kind!==undefined){if(active.has(+kind))active.delete(+kind);else active.add(+kind);}
    if(b.id==='toToday')chosen=day();
    if(step){
      const [y,m]=chosen.split('-').map(Number);
      chosen=new Date(Date.UTC(y,m-1+Number(step),1)).toISOString().slice(0,10);
    }
    if(date)chosen=date;
    const top=$('agenda').scrollTop;
    const cell=star&&!studentView&&b.closest('article').querySelector('a').href;
    draw(!!mode||kind!==undefined||b.id==='mySchools');
    $('agenda').scrollTop=star?top:0;
    if(star&&studentView)Array.from($('agenda').querySelectorAll('[data-star]')).find(btn=>btn.dataset.star===star)?.focus({preventScroll:true});
    if(cell)Array.from($('agenda').querySelectorAll('a')).find(a=>a.href===cell)?.closest('article').querySelector('button').focus({preventScroll:true});
    if(date){
      $('monthGrid').querySelector('[aria-pressed=true]').focus({preventScroll:true});
      if(matchMedia('(max-width:850px)').matches)$('agenda').scrollIntoView({block:'nearest'});
    }
  };
})();
