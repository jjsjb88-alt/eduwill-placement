const test=require('node:test');
const assert=require('node:assert/strict');
const plan=require('../academy/review-plan.js');

const g=(date,wrong,kind='데일리')=>({kind,subject:'어휘',date,wrong});

test('마지막 오답일 기준 1·3·7일 뒤에 복습을 배치한다',()=>{
  const p=plan.build([g('2026-12-10',['abate'])],'2026-12-11');
  assert.deepEqual(p.words[0].reviews,['2026-12-11','2026-12-13','2026-12-17']);
  assert.deepEqual(p.schedule.map(s=>s.words.length),[1,0,1,0,0,0,1]);
});

test('같은 날 재시험 오답은 하루 1회로 세고, 14일 안 2회 이상이면 반복 오답',()=>{
  const p=plan.build([g('2026-12-01',['vivid']),g('2026-12-01',['vivid']),g('2026-12-08',['vivid','candid'])],'2026-12-10');
  const vivid=p.words.find(w=>w.word==='vivid');
  assert.equal(vivid.count,2);
  assert.equal(vivid.repeat,true);
  assert.deepEqual(p.repeat,['vivid']);
  assert.ok(p.schedule[0].words.includes('vivid'),'반복 오답은 오늘 목록에 포함');
  assert.equal(p.words[0].word,'vivid','많이 틀린 단어가 먼저');
});

test('데일리 외 성적·미래 날짜·잘못된 값은 무시한다',()=>{
  const p=plan.build([g('2026-12-05',['x'],'주간'),g('2026-12-20',['future']),g('bad',['y']),{kind:'데일리',date:'2026-12-05'},g('2026-12-05',['',null,' z '])],'2026-12-10');
  assert.deepEqual(p.words.map(w=>w.word),['z']);
  assert.equal(p.tests,1);
});

test('월말·연말을 넘어도 날짜를 정확히 계산한다',()=>{
  assert.equal(plan.addDays('2026-12-29',3),'2027-01-01');
  assert.equal(plan.addDays('2027-02-27',2),'2027-03-01');
});

test('반 요약은 최근 기간 오답 학생 수와 오늘 복습량을 낸다',()=>{
  const people=[
    {id:'S1',name:'가상하나',grades:[g('2026-12-09',['abate','vivid'])]},
    {id:'S2',name:'가상두리',grades:[g('2026-12-09',['abate']),g('2026-11-01',['old'])]}
  ];
  const r=plan.classSummary(people,'2026-12-10');
  assert.deepEqual(r.top[0],{word:'abate',students:2});
  assert.ok(!r.top.some(t=>t.word==='old'));
  assert.equal(r.students[0].name,'가상하나');
  assert.equal(r.students[0].due,2);
});

test('학생 전달 문구에 날짜별 단어와 안내가 들어간다',()=>{
  const text=plan.message('가상하나',plan.build([g('2026-12-10',['abate'])],'2026-12-11'));
  assert.match(text,/12\/11\(금\) abate/);
  assert.match(plan.message('가상하나',plan.build([],'2026-12-11')),/오답이 없습니다/);
});

test('복습 플래너 화면은 단어를 이스케이프하고 오답이 없으면 안내만 보인다',()=>{
  const vm=require('node:vm'),fs=require('node:fs');
  const window={ReviewPlan:plan};
  vm.runInNewContext(fs.readFileSync(require.resolve('../academy/review-view.js'),'utf8'),{window,Intl,navigator:{},document:{}});
  const html=window.ReviewView.section({grades:[g('2026-12-10',['<b>x</b>'])]},'2026-12-11');
  assert.match(html,/&lt;b&gt;x&lt;\/b&gt;/);
  assert.doesNotMatch(html,/<b>x<\/b>/);
  assert.match(window.ReviewView.section({grades:[]},'2026-12-11'),/오답이 아직 없습니다/);
  assert.match(window.ReviewView.classSection([],'2026-12-11'),/등록된 학생이 없습니다/);
});

test('채점 기록의 정답 뜻을 최근 기록 우선으로 붙이고 오늘 문구에만 표시한다',()=>{
  const grades=[{...g('2026-12-01',['abate']),meanings:{abate:'옛 뜻'}},{...g('2026-12-09',['abate','vivid']),meanings:{abate:'줄다'}}];
  const p=plan.build(grades,'2026-12-10');
  assert.equal(p.words.find(w=>w.word==='abate').meaning,'줄다');
  assert.equal(p.words.find(w=>w.word==='vivid').meaning,'');
  const text=plan.message('가상하나',p);
  assert.match(text,/12\/10\(목\) .*abate\(줄다\)/);
  assert.doesNotMatch(text,/12\/12\(토\) .*\(줄다\)/);
});
