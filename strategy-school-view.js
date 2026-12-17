import {compareSchools} from './strategy-school-model.js?v=20261217-pools';

const el=(tag,text,cls)=>{
  const node=document.createElement(tag);
  if(text!=null)node.textContent=text;
  if(cls)node.className=cls;
  return node;
};
const source=(text,url)=>{
  const a=el('a',text);
  a.href=url;a.target='_blank';a.rel='noopener noreferrer';
  return a;
};
const signed=(n,decimal=0)=>(n>0?'+':n<0?'−':'')+Math.abs(n).toFixed(decimal);
const direction=n=>n>0?'up':n<0?'down':'same';
const badge=(text,tone)=>el('span',text,'strat-badge '+tone);
const compact=school=>school==='한국외국어대학교'?'한국외대':school.replace('대학교','대');
const amount=value=>typeof value==='number'?value.toLocaleString('ko-KR')+'명':value??'—';
const delta=(a,b)=>Number.isInteger(a)&&Number.isInteger(b)?b-a:null;
const gap=(score,grade)=>{
  const text=el('span',null,'strat-school-gap');
  text.append(badge(grade,grade==='도전'?'below':'above'),
    el('strong',signed(score,1)+'%p',score<0?'below':'above'));
  return text;
};

function quotaCell(label,before,current) {
  const cell=el('span',null,'strat-school-quota');
  const trend=delta(before,current);
  cell.append(el('small',label),el('strong',amount(before)+' → '+amount(current)));
  if(trend!=null)cell.append(badge(trend?signed(trend)+'명':'유지',direction(trend)));
  return cell;
}

function majors(units,seenGroups) {
  const list=el('ul',null,'strat-major-list');
  for(const row of units){
    const item=el('li',null,'strat-major');
    const label=el('span');
    label.append(el('strong',row.major),el('small',row.campus));
    const comparison=row.score==null?el('span',row.confirmed?'성적 비교 보류':'2027 확인 대기','strat-note'):gap(row.score,row.grade);
    const seats=el('span');
    if(row.limit){
      seats.append(el('strong',[row.selection,row.pool].filter(Boolean).join(' · ')),el('small',row.limit));
    }else if(row.group){
      const key=JSON.stringify([row.campus,row.group]);
      seats.append(el('strong',seenGroups.has(key)?'공동 선발':'공동 '+amount(row.seats)),el('small',row.group));
      seenGroups.add(key);
    }else{
      const now=row.seats==null?'—':(row.kind==='최대 모집인원'?'최대 ':'')+amount(row.seats);
      seats.append(el('strong',row.change!=null?amount(row.before)+' → '+now:now));
      if(row.change!=null){
        seats.append(badge(row.change?signed(row.change)+'명':'유지',direction(row.change)));
        if(row.rate!=null)seats.append(el('small','2026 '+row.rate+':1'));
      }
      if(row.kind==='유형1')seats.append(el('small','일반 유형1'));
    }
    item.append(label,comparison,seats);
    if(row.note)item.append(el('small',row.note,'strat-major-note'));
    list.append(item);
  }
  return list;
}
function renderSchool(data,track) {
  const item=el('details',null,'strat-school-item');
  item.dataset.school=data.school;
  const summary=el('summary',null,'strat-school-row');
  const name=el('span',null,'strat-school-name');
  name.append(el('strong',data.school));
  if(data.scope)name.append(el('small',data.scope));
  const lead=el('span',null,'strat-school-lead');
  if(data.lead){
    lead.append(el('strong',data.lead.major),gap(data.lead.score,data.lead.grade),
      el('small',data.lead.campus+' · 안정·적정 '+data.scored.filter(row=>row.grade!=='도전').length+'개 / 도전 '+data.scored.filter(row=>row.grade==='도전').length+'개'));
  }else lead.append(badge(data.status,'same'));
  const deadline=el('span',null,'strat-school-deadline');
  const examDates=[...new Set(data.exams.map(([date])=>date))];
  deadline.append(el('strong',data.dates.length?'마감 '+data.dates.join(' / '):'마감 확인'),
    el('small',examDates.length?'필기 '+examDates.join(' / '):'필기 일정은 학과별 확인'));
  summary.append(name,lead,quotaCell('일반',data.before[0],data.current[0]),quotaCell('학사',data.before[1],data.current[1]),deadline);
  item.append(summary);
  item.addEventListener('toggle',()=>{
    if(!item.open||item.children.length>1)return;
    const detail=el('div',null,'strat-school-details');
    const heading=el('div',null,'strat-school-detail-top');
    heading.append(el('h4','인문 '+track+'편입 모집단위'));
    const links=el('span');
    if(data.guide)links.append(source(data.current.every(v=>v==null)?'2027 입학처 안내 ↗':'2027 모집표 ↗',data.guide));
    if(data.school==='단국대학교')links.append(source('천안 2027 모집표 ↗','./quotas/?school='+encodeURIComponent('단국대학교(천안)')));
    if(data.school==='상명대학교')links.append(source('천안 2027 모집표 ↗','./quotas/?school='+encodeURIComponent('상명대학교(천안)')));
    if(data.before.some(v=>v!=null))links.append(source('2026 모집 근거 ↗',data.source));
    heading.append(links);
    detail.append(heading);
    if(data.selection)detail.append(el('p',data.selection,'strat-note'));
    for(const note of data.guideNotes)detail.append(el('p',note,'strat-note'));
    if(data.exams.length){
      const dates=el('ul',null,'strat-school-exams');
      for(const [,title,info] of data.exams)dates.append(el('li',title+' · '+info));
      detail.append(dates);
    }
    const groups=new Set();
    if(data.scored.length)detail.append(majors(data.scored,groups));
    else detail.append(el('p','현재 학생 성적으로 비교할 수 있는 인문 모집단위가 없습니다.','strat-note'));
    const unscored=data.units.filter(row=>row.score==null);
    if(unscored.length){
      const more=el('details',null,'strat-unscored');
      more.append(el('summary','성적 비교 보류·모집 확인 대기 '+unscored.length+'개'),majors(unscored,groups));
      detail.append(more);
    }
    item.append(detail);
  });
  return item;
}

export function schoolPanel(report,catalog,focusRows) {
  const panel=el('section',null,'strat-panel strat-school-panel');
  panel.id='strategySchoolPanel';
  panel.append(el('h3','대학 전체 비교'),el('p',
    '대표 학과는 선택한 전형에서 영어 백분위 격차가 가장 유리한 인문 학과입니다. 정원 열은 모집요강에 나온 캠퍼스 범위의 전체 계열 합계입니다. 학교명을 펼치면 학과별 정원과 전형 조건이 나옵니다.','strat-note'));
  const controls=el('div',null,'strat-school-controls');
  const track=el('select');
  track.add(new Option('인문 일반편입','일반'));
  track.add(new Option('인문 학사편입','학사'));
  const query=el('input');
  query.type='search';query.placeholder='학교명 입력';
  const filter=el('select');
  for(const [label,value] of [['전체 대학','all'],['성적 비교 가능','scored'],['비교 보류·모집 확인 대기','pending']])filter.add(new Option(label,value));
  const exam=el('select');
  const sort=el('select');
  for(const [label,value] of [['백분위 격차','gap'],['일반 모집 증감','general'],['학사 모집 증감','bachelor'],['학교명','name']])sort.add(new Option(label,value));
  for(const [label,input] of [['전형',track],['대학 검색',query],['비교 상태',filter],['필기일',exam],['정렬',sort]]){
    const field=el('label',label);
    field.append(input);
    controls.append(field);
  }
  const count=el('p',null,'strat-result');
  count.setAttribute('aria-live','polite');
  const headers=el('div',null,'strat-school-row strat-school-head');
  for(const label of ['대학 · 확인 범위','대표 인문 학과','일반 2026→2027','학사 2026→2027','원서 · 필기'])headers.append(el('span',label));
  const list=el('div',null,'strat-school-list');
  const all=Object.fromEntries(['일반','학사'].map(t=>[t,compareSchools(report,catalog,t,focusRows)]));
  const countTotal=all['일반'].length;
  const searchKey=value=>value.normalize('NFKC').replace(/\s/g,'');
  const dateOrder=text=>{
    const [month,day]=text.split('/').map(Number);
    return (month===12?0:month)*100+day;
  };
  function updateExamOptions(){
    const current=exam.value;
    const dates=new Map();
    for(const row of all[track.value]){
      for(const day of new Set(row.exams.map(([date])=>date)))dates.set(day,(dates.get(day)??0)+1);
    }
    exam.replaceChildren(new Option('전체 필기일',''),...[...dates.keys()].sort((a,b)=>dateOrder(a)-dateOrder(b))
      .map(day=>new Option(day+' · '+dates.get(day)+'개 대학',day)));
    if(dates.has(current))exam.value=current;
  }
  function update(){
    const term=searchKey(query.value);
    const schools=all[track.value].filter(row=>(searchKey(row.school).includes(term)||searchKey(compact(row.school)).includes(term))&&
      (filter.value==='all'||Boolean(row.lead)===(filter.value==='scored'))&&(!exam.value||row.exams.some(([day])=>day===exam.value)));
    const sortValue=sort.value;
    function value(data){
      if(sortValue==='gap')return data.lead?.score??-Infinity;
      const i=sortValue==='general'?0:1;
      return delta(data.before[i],data.current[i])??-Infinity;
    }
    schools.sort((a,b)=>(sortValue==='name'?0:value(b)-value(a))||a.school.localeCompare(b.school,'ko'));
    const compared=schools.filter(s=>s.lead).length;
    count.textContent=schools.length+'개 / '+countTotal+'개 대학 · 성적 비교 가능 '+compared+'개';
    headers.hidden=!schools.length;
    list.replaceChildren(...schools.map(row=>renderSchool(row,track.value)));
  }
  for(const input of [filter,sort,exam])input.onchange=update;
  track.onchange=()=>{updateExamOptions();update();};
  query.oninput=update;
  panel.append(controls,count,headers,list,el('p',
    '대학별 총원은 2026 공시·최종 경쟁률과 2027 모집요강 기준입니다. 정원·상한·공동모집의 범위가 다른 곳은 차이를 비웠습니다. 학사편입은 지원 자격을 별도로 확인하세요.','strat-note strat-school-foot'));
  updateExamOptions();update();
  return {panel,countTotal};
}

