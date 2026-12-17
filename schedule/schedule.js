'use strict';
(()=>{
  const $=id=>document.getElementById(id);
  const token=location.hash.slice(1);
  const shared=!token&&!!$('finder');
  const norm=s=>s.replace(/\s/g,'').replaceAll('대학교','대').replaceAll('여자대','여대').toLowerCase();
  if(shared){
    $('finder').hidden=false;
    $('search').oninput=()=>draw(true);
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
  let selected='',month='',months=[];
  const dayKey=(m,d)=>m+'-'+String(d).padStart(2,'0');
  function draw(reset=false){
    if(!model)return;
    for(const b of document.querySelectorAll('nav button'))b.setAttribute('aria-pressed',b.dataset.type===type);
    const term=shared?norm($('search').value):'',byDay=new Map();
    for(const event of model.events){
      if(!norm(event.name).includes(term))continue;
      if(type!=='all'&&!event.tags.some(tag=>groups[type].includes(tag)))continue;
      if(!byDay.has(event.date))byDay.set(event.date,[]);
      byDay.get(event.date).push(event);
    }
    const day=now(),keys=[...byDay.keys()].sort(),next=keys.find(k=>k>=day)||keys.at(-1);
    if(!month||reset===true){
      selected=next||day;
      month=selected.slice(0,7);
      if(!months.includes(month))month=months[0];
    }
    const dates=keys.filter(k=>k.startsWith(month));
    if(!selected.startsWith(month))selected=dates[0]||dayKey(month,1);
    const pos=months.indexOf(month);
    $('prev').disabled=pos<=0;$('next').disabled=pos===months.length-1;
    $('month').value=month;
    const [year,m]=month.split('-').map(Number),offset=new Date(year,m-1,1).getDay(),last=new Date(year,m,0).getDate();
    const grid=$('grid'),detail=$('timeline');grid.replaceChildren();detail.replaceChildren();
    for(const w of '일월화수목금토')append('b',grid,w);
    for(let i=0;i<offset;i++)append('div',grid);
    for(let d=1;d<=last;d++){
      const key=dayKey(month,d),items=byDay.get(key)||[];
      const b=append('button',grid);b.dataset.date=key;
      b.setAttribute('aria-pressed',key===selected);b.setAttribute('aria-label',stamp(key)+' 일정 '+items.length+'건');
      if(key===day)b.setAttribute('aria-current','date');
      append('strong',b,String(d));
      const level=items.reduce((v,e)=>Math.max(v,e.level||0),0);
      if(level)b.dataset.level=level;
      for(const e of items.slice(0,3)){
        const tag=e.tags[0],line=append('span',b,e.name);
        line.dataset.group=Object.keys(groups).find(g=>e.tags.some(t=>groups[g].includes(t)))||'etc';
        line.title=e.name+' · '+(labels[tag]||tag);
      }
      if(items.length>3)append('small',b,'+'+(items.length-3));
      b.onclick=()=>{selected=key;draw();$('timeline').scrollIntoView({block:'nearest'});};
    }
    $('count').textContent=dates.reduce((n,k)=>n+byDay.get(k).length,0)+'건';
    const entries=byDay.get(selected)||[];
    append('h2',detail,stamp(selected)+' · '+entries.length+'건');
    if(!entries.length)append('p',detail,keys.length?'이 날짜에는 해당 일정이 없습니다.':'조건에 맞는 일정이 없습니다.');
    for(const event of entries){
      const article=append('article',detail);
      const title=append('h3',article,event.name);
      append('small',title,event.tags.map(t=>labels[t]||t).join(' · '));
      if(event.level)append('em',article,notice[event.level]);
      if(event.times.length)append('strong',article,event.times.join(' / '));
      if(event.detail)append('p',article,event.detail);
    }
  }
  function move(m){month=m;selected='';draw();}
  $('prev').onclick=()=>move(months[months.indexOf(month)-1]);
  $('next').onclick=()=>move(months[months.indexOf(month)+1]);
  $('month').onchange=()=>move($('month').value);
  $('today').onclick=()=>{selected=now();month=selected.slice(0,7);draw();};
  function display(){
    months=[...new Set(model.events.map(e=>e.date.slice(0,7)).concat(now().slice(0,7)))].sort();
    $('month').replaceChildren(...months.map(m=>new Option(m.replace('-','.') ,m)));
    if(!months.includes(month))month='';

    const extra=model.missing.length?' · 일정 확인 필요 '+model.missing.join(', '):'';
    $('status').textContent='전체 '+model.events.length+'건'+(model.basis?' · 원본 '+model.basis:'')+extra;
    $('alerts').replaceChildren();
    for(const [date,w] of model.warnings.sort((a,b)=>b[1].level-a[1].level)){

      const b=append('button',$('alerts'),stamp(date)+'　'+notice[w.level]);b.dataset.level=w.level;
      append('span',b,w.overlaps.length?w.overlaps.join(' / '):w.names.join(' · '));
      b.onclick=()=>{type='exam';selected=date;month=date.slice(0,7);draw();$('timeline').scrollIntoView({block:'nearest'});};
    }
    $('schedule').hidden=false;draw();
  }
  function close(text){
    previous='';model=null;$('grid').replaceChildren();$('schedule').hidden=true;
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
  for(const b of document.querySelectorAll('nav button'))b.onclick=()=>{type=b.dataset.type;draw(true);};
  $('refresh').onclick=refresh;
  window.addEventListener('hashchange',()=>location.reload());
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh();});
  refresh();
})();
