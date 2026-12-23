// 분원 학생 입시 일정 모으기(academy/season-plan.js). 합성 학생과 가상 대학만 사용한다.
const {test}=require('node:test'),assert=require('node:assert/strict');
require('../academy/diary-exams.js');
const S=require('../academy/season-plan.js');
const ev=(date,tags,name,detail='')=>({date,tags,name,detail,cell:''});
const events=[ev('2026-12-23',['원마'],'가상갑대','17:00'),ev('2026-12-25',['필기'],'가상갑대','10:00~11:30'),ev('2026-12-25',['필기'],'가상을대','11:00~12:20'),
  ev('2026-12-26',['서마'],'가상을대','온라인 18:00'),ev('2026-12-28',['최초합','등록'],'가상갑대'),ev('2026-12-29',['원접'],'가상갑대'),ev('2027-02-20',['추가합'],'가상갑대')];
const A='가상갑대||가상경영|인문|일반',B='가상을대||가상영문|인문|일반';
const people=[{id:'1',name:'가상하나',choices:[A,B]},{id:'2',name:'가상둘',choices:[A]},{id:'3',name:'가상셋',choices:[]}];
const names=(days,date,school)=>days.find(d=>d.date===date).items.find(i=>i.name===school).people.map(p=>p.name);

test('날짜와 대학별로 학생을 모은다 · 접수 시작 같은 일정과 기간 밖 일정은 뺀다',()=>{
  const days=S.board(people,events,{from:'2026-12-23',to:'2027-01-05'});
  assert.deepEqual(days.map(d=>d.date),['2026-12-23','2026-12-25','2026-12-26','2026-12-28']);
  assert.deepEqual(names(days,'2026-12-23','가상갑대'),['가상둘','가상하나']);
  assert.deepEqual(names(days,'2026-12-26','가상을대'),['가상하나']);
});
test('시험 시간이 겹치는 학생을 앞에 두고 표시한다',()=>{
  const exam=S.board(people,events,{from:'2026-12-25',to:'2026-12-25'})[0].items.find(i=>i.name==='가상갑대');
  assert.deepEqual(exam.people.map(p=>[p.name,p.level]),[['가상하나',3],['가상둘',0]]);
  assert.deepEqual(exam.people[0].times,['10:00–11:30']);
});
test('종류로 거르고, 두 종류에 걸친 일정은 양쪽에 나온다',()=>{
  const of=kind=>S.board(people,events,{from:'2026-12-23',to:'2027-01-05',kind}).map(d=>d.date);
  assert.deepEqual(of('시험'),['2026-12-25']);
  assert.deepEqual(of('마감'),['2026-12-23','2026-12-26','2026-12-28']);
  assert.deepEqual(of('발표'),['2026-12-28']);
});
test('한 모집단위의 원서·서류·시험 날짜를 채운다',()=>{
  const d=S.unitDates(A,events);
  assert.deepEqual([d.deadline,d.documents,d.exam],['2026-12-23','','2026-12-25']);
  assert.deepEqual(d.items.map(x=>x.labels.join('·')),['원서 마감','필기','최초 합격 발표·등록','추가 합격']);
  assert.deepEqual([S.unitDates(B,events).documents,S.unitDates('없는대||학과|인문|일반',events).deadline],['2026-12-26','']);
});
test('이미 기록한 원서: 학교 표기와 띄어쓰기 차이는 같은 원서 · 캠퍼스와 계열은 양쪽에 있을 때만 비교',()=>{
  const u={school:'가상여대',campus:'',department:'가상 경영',track:'일반',field:'인문',year:2027},a={school:'가상여자대학교',campus:'제1',department:'가상경영',track:'일반',field:'',year:2027};
  assert.ok(S.sameUnit(a,u));assert.ok(S.sameUnit({...a,field:'인문'},u));
  for(const x of [{field:'자연'},{track:'학사'},{year:2026},{department:'가상경제'},{school:'가상대학교'}])assert.ok(!S.sameUnit({...a,...x},u),JSON.stringify(x));
  assert.ok(!S.sameUnit(a,{...u,campus:'제2'}));
});
test('메신저용 글에 날짜, 대학, 학생이 들어간다',()=>{
  const text=S.text('가상 분원',S.board(people,events,{from:'2026-12-25',to:'2026-12-26'}));
  assert.ok(text.startsWith('가상 분원\n\n12/25(금)\n· 가상갑대 필기 — 가상하나(시간 겹침), 가상둘'),text);
});
