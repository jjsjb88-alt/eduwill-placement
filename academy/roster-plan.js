'use strict';
// 명단(엑셀·붙여넣기·배치상담 명단)과 학생 명부를 대조해 줄마다 할 일을 정한다. 순수 함수만 둔다(브라우저·Node 공용).
// 이름만으로는 같은 학생이라고도, 다른 학생이라고도 보지 않는다. 이름+뒷자리가 같거나, 같은 반에 이름이 같고 뒷자리가 비어 있는 학생이
// 한 명일 때만 잇고, 이름이 같은 학생이 있으면 나머지는 직원이 고르게 한다(ask).
(function(root){
  const C=typeof module==='object'&&module.exports?require('./consult-plan.js'):root.ConsultPlan;
  const norm=s=>String(s||'').normalize('NFC').replace(/\s+/g,'').toLowerCase();
  // 학생이 치는 이름. 명단에는 이름 뒤에 동명이인 구분(2, B)이나 메모((주말))를 붙여 두기도 하지만 학생은 자기 이름만 친다.
  const ownName=s=>norm(s).replace(/^([가-힣]{2,})[^가-힣].*$/,'$1');
  // 입실 확인값. 교직원 쪽(academic/store.js credentials)과 학생 화면(classroom/student.js)이 함께 쓴다.
  const entryKey=(name,tail)=>'n:'+ownName(name)+':'+tail;
  // 이름과 뒷자리가 모두 같으면 같은 사람으로 본다(배치상담 명단과 명부, 또는 명부의 두 기록).
  const samePerson=(a,b)=>!!a.tail&&a.tail===b.tail&&ownName(a.name)===ownName(b.name);
  const clean=s=>String(s??'').trim().normalize('NFC').replace(/\s+/g,' ');
  const tailOf=v=>{const d=String(v??'').replace(/\D/g,'');return d.length>=4?d.slice(-4):'';};
  const half=s=>String(s).normalize('NFKC'),digits=s=>(half(s).match(/\p{Nd}/gu)||[]).length,hide=s=>s.replace(/\p{Nd}/gu,'*');  // 전각 숫자도 센다
  const describe=p=>[p.name,p.tail?'끝 '+p.tail:'뒷자리 없음',p.status==='등록'?p.classroom:p.status,C.hidden(p)?'숨긴 학생':''].filter(Boolean).join(' · ');
  // 이미 있는 학생에게 할 일
  function against(item,p){
    item.id=p.id;
    const tail=item.tail&&item.tail!==p.tail,joined=item.placement&&!p.placement;
    if(p.placement)item.placement='';
    item.adds=item.info?C.changes(p,item.info,true):[];  // 비어 있는 상담 정보만 채운다
    const extra=[tail?(p.tail?'뒷자리 '+p.tail+' → '+item.tail:'뒷자리 등록'):'',joined?'배치상담 연결':'',item.adds.length?'상담 정보 추가':''].filter(Boolean);
    if(p.status!=='등록'){item.kind=p.status==='상담'?'enroll':'back';item.note=[C.hidden(p)?'숨긴 학생':'',p.status+' → 등록',...extra].filter(Boolean).join(' · ');}
    else if(norm(p.classroom)!==norm(item.classroom)){item.kind='move';item.note=[p.classroom+' → '+item.classroom,...extra].join(' · ');}
    else{item.kind=extra.length?'update':'same';item.note=extra.join(' · ');}
  }
  function plan(rows,people,directory=[]){
    const items=[],used=new Map(),linked=new Set(people.map(p=>p.placement).filter(Boolean));
    rows.forEach((r,i)=>{
      const item={row:i+1,name:clean(r.name),tail:tailOf(r.tail),classroom:clean(r.classroom),placement:r.placement||'',id:'',kind:'new',note:'',options:[]};
      items.push(item);
      const got=r.info?C.read(r.info):null;
      if(got&&Object.keys(got.info).length)item.info=got.info;
      if(got?.bad.length)item.bad=got.bad;  // 읽지 못한 칸은 비워 두고 저장하되 줄마다 알려 준다
      const skip=note=>{item.kind='skip';item.note=note;};
      if(!item.name)return skip('이름 없음');
      if(!item.classroom)return skip('반 없음');
      // 칸이 밀려 전화번호가 이름이나 반에 들어간 줄은 저장하지 않는다(전체 번호가 남지 않게).
      if(digits(item.name)>3||digits(item.classroom)>6){for(const k of ['name','classroom'])item[k]=hide(item[k]);return skip('이름이나 반 칸에 전화번호가 섞여 있음');}
      if(r.odd)return skip('숫자가 둘이라 번호와 반을 구별할 수 없음 · 전화번호를 붙여 쓰거나 칸을 탭으로 나눠 주세요');
      if((half(item.classroom).match(/\d{4,}/g)||[]).some(n=>!/^20\d\d$/.test(n))&&!people.some(p=>norm(p.classroom)===norm(item.classroom))){
        item.classroom=hide(item.classroom);return skip('반 이름에 네 자리 숫자가 있음 · 번호 일부가 섞였는지 확인하세요');}
      const key=norm(item.name),dup=used.get(key+'|'+item.tail);
      if(dup)return skip(norm(dup.classroom)===norm(item.classroom)?'명단에 두 번 있음':
        item.tail?'한 학생은 한 반만 등록됩니다('+dup.row+'번째 줄 '+dup.classroom+')':'이름이 같은 줄이 또 있음 · 뒷자리를 넣어 구별하세요');
      used.set(key+'|'+item.tail,item);
      if(r.theirs)item.note='보호자 번호로 적혀 있어 뒷자리는 넣지 않음';
      if(!item.placement&&item.tail){
        const found=directory.filter(m=>norm(m.name)===key&&m.tail===item.tail);
        if(found.length===1&&!linked.has(found[0].id))item.placement=found[0].id;
      }
      const mates=people.filter(p=>norm(p.name)===key);
      const sure=[people.find(p=>r.placement&&p.placement===r.placement),...mates.filter(p=>item.tail&&p.tail===item.tail)].filter(Boolean);
      const unsure=mates.filter(p=>!item.tail||!p.tail);
      const near=unsure.filter(p=>p.status==='등록'&&norm(p.classroom)===norm(item.classroom));
      // 같은 반에 뒷자리가 같고 이름만 다른 학생: 어느 한쪽 이름이 오타일 수 있다.
      const typo=!sure.length&&item.tail?people.filter(p=>norm(p.name)!==key&&p.tail===item.tail&&p.status==='등록'&&norm(p.classroom)===norm(item.classroom)):[];
      item.options=[...mates,...typo].map(p=>({id:p.id,label:describe(p)}));
      const match=new Set(sure).size===1?sure[0]:!sure.length&&near.length===1&&mates.length===1?near[0]:null;
      if(match){against(item,match);item.options=[];}
      else if(mates.length){
        if(!sure.length&&!unsure.length)item.apart=mates.map(p=>p.id);
        item.kind='ask';item.note=sure.length||unsure.length?'이름이 같은 학생이 있습니다. 같은 학생인지 골라 주세요.':'이름이 같고 뒷자리가 다른 학생이 있습니다. 번호가 바뀐 같은 학생인지 골라 주세요.';}
      else if(typo.length){item.kind='ask';item.note='같은 반에 뒷자리가 같은 학생이 있습니다. 이름을 잘못 적은 같은 학생인지 골라 주세요.';}
    });
    // 이름이 같은 줄이 둘인데 한 줄에만 뒷자리가 있으면 같은 학생인지 알 수 없다. 뒷자리 없는 새 학생 줄은 저장하지 않는다.
    for(const item of items)if(item.kind==='new'&&!item.tail&&!item.placement&&items.some(x=>x!==item&&x.kind!=='skip'&&norm(x.name)===norm(item.name)))
      Object.assign(item,{kind:'skip',note:'이름이 같은 줄이 또 있음 · 뒷자리를 넣어 구별하세요',options:[]});
    // 두 줄이 같은 기존 학생을 가리키면 뒤의 줄은 직원이 고르게 한다.
    const taken=new Set();
    for(const item of items){
      if(!item.id)continue;
      if(taken.has(item.id)){const p=people.find(x=>x.id===item.id);delete item.adds;Object.assign(item,{id:'',kind:'ask',note:'위의 다른 줄이 이미 이 학생입니다.',options:[{id:p.id,label:describe(p)}]});}
      else taken.add(item.id);
    }
    // 뒷자리가 다른 같은 이름의 학생이 모두 명단의 다른 줄에 따로 있으면 다른 사람이 분명하므로 묻지 않는다. 저장할 때 그 학생 번호(apart)를 함께 보낸다.
    for(const item of items){
      if(item.kind==='ask'&&item.apart?.every(id=>taken.has(id)))Object.assign(item,{kind:'new',note:'이름이 같은 다른 학생 있음'});
      else delete item.apart;
    }
    const rooms=new Set(items.filter(x=>x.kind!=='skip').map(x=>norm(x.classroom))),named=new Set(items.map(x=>norm(x.name)));
    // 명단에 나온 반의 재원생 중 명단에 이름이 없는 학생: 그만둔 학생인지 직원이 확인한다.
    const missing=people.filter(p=>p.status==='등록'&&rooms.has(norm(p.classroom))&&!taken.has(p.id)&&!named.has(norm(p.name)));
    return {items,missing};
  }
  // 직원이 고른 값: '' 아직, 'new' 새 학생, 'skip' 건너뛰기, 그 밖은 기존 학생 번호
  function choose(item,pick,people){
    if(!pick||pick==='skip')return pick?{...item,kind:'skip',note:'건너뛰기'}:item;
    const next={...item};
    if(pick==='new')return Object.assign(next,{kind:'new',id:'',fresh:true,note:'새 학생으로 등록'});
    against(next,people.find(p=>p.id===pick));
    return next;
  }
  const DOING=['new','enroll','back','move','update'];
  const toSave=items=>items.filter(x=>DOING.includes(x.kind)).map(({row,id,name,tail,classroom,placement,info,fresh,apart})=>
    ({row,...(id?{id}:{}),name,tail,classroom,...(placement?{placement}:{}),...(info?{info}:{}),...(id?{}:fresh?{fresh:true}:apart?{apart}:{})}));
  // 반 출석부의 뒷자리 명단을 읽는다: 한 줄에 '이름 1234'(또는 이름과 전화번호. 번호나 순번이 앞에 와도 된다). people은 이 반 학생이다.
  // 이름에 숫자가 든 학생이 있으므로(가상하나, 가상하나2) 숫자를 모두 떼고 남은 글자를 이름으로 보지 않는다. 그러면 가상하나2의 번호가 가상하나에게 간다.
  // 이 반 학생의 이름을 뺀 나머지가 번호 하나일 때만 그 학생의 줄로 본다. 번호가 둘이거나 생년월일이 적힌 줄은 읽지 않는다.
  const PHONE='(?:\\+?82[\\s.)-]*0?\\d{1,2}|0\\d{1,2}|1[016789])[\\s.)-]*\\d{3,4}[\\s.-]*\\d{4}|(?!(?:19|20)\\d{6}(?!\\d))\\d{4}[.-]?\\d{4}';  // 엑셀이 앞의 0을 지운 번호(10…)도 받는다
  const ONE=new RegExp('^(?:'+PHONE+'|\\d{4})$'),INSIDE=new RegExp('(^|\\D)(?:'+PHONE+')(?!\\d)','g');
  function readTails(text,people){
    const found=new Map(),missing=[],ambiguous=[],invalid=[];
    const names=people.map(p=>({id:p.id,name:norm(p.name),at:new RegExp([...norm(p.name)].map(c=>c.replace(/[.*+?^${}()|[\]\\\/]/,'\\$&')).join('\\s*'),'i')}));
    for(const raw of String(text||'').split(/\r?\n/).map(l=>l.trim()).filter(Boolean)){
      const line=half(raw.replace(/[‐-―−ㅡ]/g,'-')).replace(/^\d{1,3}(?:[.)]\s*|\s+)(?=[^\d\s])/,'');  // 맨 앞의 순번
      const hits=names.flatMap(p=>{
        const m=p.at.exec(line);if(!m)return [];
        const rest=[line.slice(0,m.index),line.slice(m.index+m[0].length)].map(v=>v.replace(/^[\s,:;/|()=-]+|[\s,:;/|()]+$/g,'')).filter(Boolean);
        return rest.length===1&&ONE.test(rest[0])?[{...p,tail:rest[0].replace(/\D/g,'').slice(-4)}]:[];
      });
      const longest=Math.max(0,...hits.map(p=>p.name.length)),match=hits.filter(p=>p.name.length===longest);
      if(match.length===1){found.set(match[0].id,match[0].tail);continue;}
      // 읽지 못한 줄은 이름만 알린다(전화번호를 되풀이하지 않는다)
      const name=line.replace(INSIDE,'$1 ').split(/[\s,]+/).filter(v=>/[^\d+().:;/|=-]/.test(v)).join('').replace(/\d{4,}$/,'');
      if(match.length)ambiguous.push(name);
      else if(!name||line.replace(/\D/g,'').length<4||names.some(p=>p.name===norm(name)))invalid.push(name||'(이름 없음)');
      else missing.push(name);
    }
    return {found,missing,ambiguous,invalid};
  }
  // 뒷자리가 없는 학생(students)을 배치상담 명단에서 찾는다. people은 분원 학생 모두다. 연결해 둔 학생은 그 기록만 본다.
  // 연결이 없으면 이름이 같은 기록이 하나뿐이고, 그 번호의 주인일 수 있는 같은 이름의 학생이 분원에 없을 때만 찾은 것으로 본다.
  // 같은 반에 이름이 같은 학생이 있으면 '이름 뒷자리' 줄로 가릴 수 없으므로 한 명씩 넣게 한다.
  // 그래도 이름만 같은 다른 사람일 수 있으므로 저장하지 않는다. 직원이 보고 저장한다.
  function findTails(students,people,directory){
    const linked=new Set(people.map(p=>p.placement).filter(Boolean)),result={found:[],unsure:[],none:[]};
    for(const p of students){
      const key=ownName(p.name),twins=people.filter(x=>x.id!==p.id&&ownName(x.name)===key);
      const list=directory.filter(m=>p.placement?m.id===p.placement:ownName(m.name)===key&&!linked.has(m.id)&&!twins.some(x=>x.tail&&x.tail===m.tail));
      if(!list.some(m=>m.tail))result.none.push(p.name);
      else if(list.length>1||twins.some(x=>!p.placement&&!x.tail&&!x.placement||x.status==='등록'&&x.classroom===p.classroom&&norm(x.name)===norm(p.name)))result.unsure.push(p.name);
      else result.found.push({id:p.id,name:p.name,tail:list[0].tail});
    }
    return result;
  }
  // 배치상담 명단에서 그만둔 학생(명부에서 숨겼거나 완전히 삭제한 학생)을 뺀다. 연결된 학생, 또는 이름과 뒷자리가 같은 학생을 그 사람으로 본다.
  // 한 사람의 기록이 둘이어서 하나만 숨겼으면 다니는 기록이 있으므로 남긴다. 그 기록에 뒷자리가 없어도 이름이 같으면 남긴다(다니는 학생의 일정을 놓치지 않게).
  function present(directory,people){
    const away=people.filter(C.hidden),here=people.filter(p=>!C.hidden(p)),among=(list,m)=>list.some(p=>p.placement===m.id||samePerson(p,m));
    return directory.filter(m=>!m.erased&&!among(away,m)||among(here,m)||here.some(p=>!p.tail&&!p.placement&&ownName(p.name)===ownName(m.name)));
  }
  // 시트가 여러 장인 엑셀에서 먼저 골라 둘 시트: 재원생 현황·명단·명부. 연도별로 여럿이면 가장 최근 것, 없으면 첫 시트.
  function rosterSheet(names){
    const year=n=>Number(/\d{2,4}/.exec(n)?.[0]||0)%100;
    return names.filter(n=>/재원|명단|명부/.test(n)&&!/퇴원|휴원|합격|상담|대기/.test(n)).sort((a,b)=>year(b)-year(a))[0]||names[0];
  }
  const api={norm,ownName,entryKey,samePerson,tailOf,plan,choose,toSave,describe,readTails,findTails,present,rosterSheet,DOING};
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.RosterPlan=api;
})(this);
