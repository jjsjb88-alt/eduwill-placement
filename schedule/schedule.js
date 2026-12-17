'use strict';
(()=>{
  const $=id=>document.getElementById(id);
  const token=location.hash.slice(1);
  const shared=!token&&!!$('finder');
  const norm=s=>s.replace(/\s/g,'').replaceAll('대학교','대').replaceAll('여자대','여대').toLowerCase();
  if(shared){
    $('finder').hidden=false;
    $('search').oninput=draw;
    $('month').onchange=()=>{showPast=!!$('month').value;draw();};
  }else if($('personal')){
    $('personal').hidden=false;
    document.querySelector('h1').textContent='나의 편입 일정';
  }
  const enc=new TextEncoder();
  const hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('');
  const groups={exam:['필기','실기','면접','고사장'],limit:['원접','원마','서접','서마','서확','서류확인','학계','원확'],result:['1단계','2단계','최초합','추가합','납부','등록','전형료','환불']};
  const labels={원접:'접수 시작',원마:'접수 마감',서접:'서류 시작',서마:'서류 마감',서확:'서류 확인',학계:'학업계획서 마감',고사장:'고사장 공개',
    '1단계':'1단계 발표','2단계':'2단계 발표',최초합:'최초 합격',추가합:'충원 합격',원확:'접수 확인',요강:'요강 공고'};
  const notice=['','이동 시간 확인','시간·대상 확인','시험 시간 겹침'];
  const stamp=d=>d.slice(5).replace('-','.')+' ('+'일월화수목금토'[new Date(d+'T12:00:00').getDay()]+')';
  function append(tag,parent,text){
    const el=document.createElement(tag);
    if(text)el.textContent=text;
    parent.append(el);return el;
  }
  let model,type='all',busy=false,previous='';
  const now=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul'}).format(new Date());
  let showPast=false;
  function draw(){
    const dayMap=new Map(),list=$('timeline');
    list.replaceChildren();
    for(const b of document.querySelectorAll('nav button'))b.setAttribute('aria-pressed',b.dataset.type===type);
    const term=shared&&norm($('search').value);
    const events=shared?model.events.filter(e=>norm(e.name).includes(term)&&e.date.startsWith($('month').value)):model.events;
    const day=now(),earlier=events.filter(e=>e.date<day).length;
    $('past').hidden=!earlier;
    $('past').textContent=showPast?'지난 일정 접기':'지난 일정 '+earlier+'건 보기';
    for(const event of events){
      if(!showPast&&event.date<day)continue;
      if(type!=='all'&&!event.tags.some(tag=>groups[type].includes(tag)))continue;
      if(!dayMap.has(event.date)){
        const section=append('section',list);section.className='day';section.id='day-'+event.date;
        append('h2',section,stamp(event.date)+(event.date===day?' 오늘':''));
        dayMap.set(event.date,append('div',section));
      }
      const article=append('article',dayMap.get(event.date));
      const title=append('h3',article,event.name);
      append('small',title,event.tags.map(t=>labels[t]||t).join(' · '));
      if(event.times.length)append('strong',article,event.times.join(' / '));
      if(event.detail)append('p',article,event.detail);
    }
    if(!dayMap.size)append('p',list,'표시할 일정이 없습니다.');
  }
  function display(){
    const extra=model.missing.length?' · 일정 확인 필요 '+model.missing.join(', '):'';
    $('status').textContent='전체 '+model.events.length+'건'+(model.basis?' · 원본 '+model.basis:'')+extra;
    $('alerts').replaceChildren();
    for(const [date,w] of model.warnings.sort((a,b)=>b[1].level-a[1].level)){
      if(date<now())continue;
      const b=append('button',$('alerts'),stamp(date)+'　'+notice[w.level]);b.dataset.level=w.level;
      append('span',b,w.overlaps.length?w.overlaps.join(' / '):w.names.join(' · '));
      b.onclick=()=>{type='exam';draw();$('day-'+date)?.scrollIntoView();};
    }
    $('schedule').hidden=false;draw();
  }
  function close(text){
    previous='';model=null;$('schedule').hidden=true;
    $('alerts').replaceChildren();$('timeline').replaceChildren();$('status').textContent=text;
  }
  async function refresh(){
    if(busy)return;
    if(shared){
      busy=true;$('refresh').disabled=true;
      try{
        const response=await fetch('./calendar.json',{cache:'no-store'});
        if(!response.ok)throw Error();
        model=await response.json();
        const month=$('month'),selected=month.value;
        month.options.length=1;
        for(const m of new Set(model.events.map(e=>e.date.slice(0,7))))month.add(new Option(m.replace('-','년 ')+'월',m));
        month.value=selected;
        display();
      }catch{close('일정을 불러오지 못했습니다. 페이지를 새로고침해 주세요.');}
      finally{busy=false;$('refresh').disabled=false;}
      return;
    }
    if(!/^[0-9a-f]{64}$/.test(token))return close('개인 일정 링크를 확인해 주세요.');
    busy=true;$('refresh').disabled=true;
    try{
      const id=hex(await crypto.subtle.digest('SHA-256',enc.encode(token)));
      const url='https://firestore.googleapis.com/v1/projects/trnasfer-2982c/databases/(default)/documents/diaryViews2027/'+id;
      const r=await fetch(url,{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(10000)});
      if(r.status===403||r.status===404)return close('만료되거나 해제된 링크입니다. 담당 선생님께 새 링크를 요청해 주세요.');
      if(!r.ok)throw Error();
      const data=await r.json();
      if(data.updateTime===previous)return;
      const raw=Uint8Array.from(atob(data.fields.body.stringValue),s=>s.charCodeAt(0));
      const key=await crypto.subtle.importKey('raw',Uint8Array.from(token.match(/../g),h=>parseInt(h,16)),'AES-GCM',false,['decrypt']);
      const clear=await crypto.subtle.decrypt({name:'AES-GCM',iv:raw.slice(0,12)},key,raw.slice(12));
      model=JSON.parse(new TextDecoder().decode(clear));display();previous=data.updateTime;
    }catch{close('일정을 불러오지 못했습니다. 연결을 확인하고 페이지를 새로고침해 주세요.');}
    finally{busy=false;$('refresh').disabled=false;}
  }
  for(const b of document.querySelectorAll('nav button'))b.onclick=()=>{type=b.dataset.type;draw();};
  $('past').onclick=()=>{showPast=!showPast;draw();$('timeline').scrollIntoView();};
  $('refresh').onclick=refresh;
  window.addEventListener('hashchange',()=>location.reload());
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh();});
  refresh();
})();
