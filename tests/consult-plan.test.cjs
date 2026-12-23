// 상담 접수 항목·연락일·합격자 자료 양식(academy/consult-plan.js). 합성 학생만 사용한다.
const {test}=require('node:test'),assert=require('node:assert/strict');
const C=require('../academy/consult-plan.js');
const T='2026-12-23',p=(id,name,more={})=>({id,name,branch:'부평',status:'상담',created:'2026-12-01T09:00:00',events:[],applications:[],...more});

test('접수 항목: 아는 것만 받고 형식을 맞춘다 · 받은 칸만 돌려준다',()=>{
  assert.deepEqual(C.clean({school:' 가상  대학교 ',toeic:'６２０점',english:'3등급',math:'',gpa:'3.8 / 4.5',started:'2026-03'}),{school:'가상 대학교',gpa:'3.8/4.5',toeic:620,english:3,math:'',started:'2026-03'});
  assert.deepEqual(C.clean({}),{});
  for(const [bad,text] of [[{toeic:'622'},/5점 단위/],[{toeic:'1000'},/990/],[{english:'10'},/1~9/],[{gpa:'4.8/4.5'},/평점/],[{path:'대학'},/목록/],[{started:'2026-13'},/시작월/],[{school:'가상대 000-0000-0001'},/전화번호/],[{other:'가'.repeat(201)},/200자/]])
    assert.throws(()=>C.clean(bad),text,JSON.stringify(bad));
});
test('기록에 넣기: 바뀐 칸만 알려 주고, 엑셀에서 올 때는 빈칸만 채운다',()=>{
  const row={base:{school:'가상대학교',toeic:620}};
  assert.deepEqual(C.apply(row,{school:'가상대학교',toeic:'',major:'경영'}),['전적대 학과','토익']);assert.deepEqual(row.base,{school:'가상대학교',major:'경영'});
  assert.deepEqual(C.apply(row,{school:'다른대학교',toeic:700,english:''},true),['토익']);assert.equal(row.base.school,'가상대학교','직원이 적은 값은 그대로');
  assert.deepEqual(C.apply(row,{school:'',major:'',toeic:''}).length,3);assert.equal(row.base,undefined,'모두 비우면 칸을 없앤다');
});
test('엑셀 칸 읽기: 수강기간의 첫 달, 날짜 서식, 수능 등급, 학력',()=>{
  const start=v=>C.read({started:v});
  for(const v of ['25.3~26.1','2025-03-02','2025년 3월','25/03 ~','45718'])assert.equal(start(v).info.started,'2025-03',v);
  for(const v of ['3월','25.1'])assert.deepEqual(start(v),{info:{},bad:['수강 시작월']},v+': 25.1은 숫자 칸의 25.10일 수도 있다');assert.equal(start('25.1~25.12').info.started,'2025-01');
  assert.deepEqual(C.read({csat:'영3 수4'}).info,{english:3,math:4});assert.deepEqual(C.read({csat:'영어 2등급'}).info,{english:2});
  assert.deepEqual(C.read({csat:'3등급',other:'노베이스'}).info,{other:'노베이스 · 수능 3등급'},'과목을 모르면 지어내지 않고 기타로 남긴다');
  assert.deepEqual(['전문대졸','전문대 2학년','학은제','4년제 휴학','대졸','해외대'].map(v=>C.read({path:v}).info.path),['전문대 졸업(예정)','전문대 재학','학점은행제','4년제 재학·수료','4년제 졸업(예정)','해외 대학']);
  assert.deepEqual(C.read({school:'가상대학교',major:'경영학과',toeic:'없음',gpa:'-'}),{info:{school:'가상대학교',major:'경영학과'},bad:[]});
  assert.deepEqual(C.read({toeic:'육백',gpa:'상위'}).bad,['토익','평점']);assert.deepEqual(C.read({toeic:'0'}),{info:{},bad:[]});
  assert.equal(C.clean({other:'토익 650(2024.5) · 국3 영2 수4 · 2025.3.2 상담'}).other,'토익 650(2024.5) · 국3 영2 수4 · 2025.3.2 상담','점수와 날짜는 전화번호가 아니다');
});
test('오늘 연락할 학생: 늦은 것부터, 미등록은 제외 · 연락일이 없는 진행 중 학생',()=>{
  const people=[p('1','가상하나',{lead:{state:'상담 중',next:'2026-12-23'}}),p('2','가상둘',{lead:{state:'등록 예정',next:'2026-12-20'}}),p('3','가상셋',{lead:{state:'상담 중',next:'2026-12-24'}}),
    p('4','가상넷'),p('5','가상다섯',{lead:{state:'미등록',next:'2026-12-01'}}),p('6','가상여섯',{lead:{state:'보류'}}),p('8','가상여덟',{created:'2026-09-01T09:00:00'}),p('7','가상일곱',{status:'등록',lead:{next:'2026-12-22'}})];
  assert.deepEqual(C.due(people,T).map(x=>x.id),['2','7','1']);assert.deepEqual(C.undated(people,T).map(x=>x.id),['4'],'두 달 넘은 접수는 세지 않는다');
  assert.equal(C.stateOf(people[3]),'상담 중','예전 기록은 상담 중으로 본다');assert.equal(C.stateOf(people[7]),'');
  assert.deepEqual(people.filter(C.open).map(x=>x.id),['1','2','3','4','6','8']);
});
test('한 줄 요약',()=>{
  assert.equal(C.summary({school:'가상대학교',major:'경영',toeic:620,english:3,math:4,gpa:'3.8/4.5'}),'가상대학교 경영 · 평점 3.8/4.5 · 토익 620 · 수능 영어 3 · 수학 4');assert.equal(C.summary(undefined),'');
});
test('합격자 자료 양식: 기존 건별 CSV와 같은 칸 · 합격 한 건에 한 줄 · 모르는 값은 정의대로',()=>{
  const win=(school,state,more={})=>({year:2027,school,campus:'',department:'가상경영',track:'일반',field:'',state,...more});
  const people=[p('1','가상하나',{tail:'0001',status:'등록',base:{school:'가상대학교',major:'경영',toeic:620,english:3,other:'노베이스',started:'2026-03'},
      applications:[win('가상을대','추가합격',{campus:'제2',department:'가상영문'}),win('가상갑대학교','합격',{track:'학사'}),win('가상갑대','합격'),win('가상병대','불합격'),win('가상정대','합격',{year:2026}),win('가상무대','예비')]}),
    p('2','가상둘',{status:'퇴원',leave:{date:'2026-10-02'},base:{path:'학점은행제',started:'2026-05'},applications:[win('가상갑대','합격')]}),p('3','가상셋',{applications:[win('가상갑대','접수 완료')]})];
  const [head,...rows]=C.results(people,2027,T);
  assert.deepEqual(head,['분원','합격연도','이름','폰_네자리','토익','수능','기타','수강개월','시작월','전적대','학과','합격순번','합격대학','합격학과','합격대학_원문','출처']);
  assert.deepEqual(rows,[['부평',2027,'가상둘','','','','미확인',6,5,'학점은행제','미확인',1,'가상갑대학교','가상경영','가상갑대','학사운영실 '+T],
    ['부평',2027,'가상하나','0001',620,'영어 3','노베이스',10,3,'가상대학교','경영',1,'가상갑대학교','가상경영','가상갑대','학사운영실 '+T],
    ['부평',2027,'가상하나','0001',620,'영어 3','노베이스',10,3,'가상대학교','경영',2,'가상을대학교(제2캠퍼스)','가상영문','가상을대 제2','학사운영실 '+T]],'전형만 다른 같은 대학·학과는 한 건');
});
test('대학 이름: 기존 합격자 자료의 표기로 맞춘다',()=>{
  for(const [raw,name] of [['건국대','건국대학교'],['숙명여대','숙명여자대학교'],['한국외대','한국외국어대학교'],['외대(글로벌)','한국외국어대학교(글로벌캠퍼스)'],['서울과기대','서울과학기술대학교'],['시립대','서울시립대학교'],['단국대 천안','단국대학교(천안캠퍼스)'],['단국대학교(천안)','단국대학교(천안캠퍼스)'],['가천대학교','가천대학교'],['학은제 (오프라인)','학점은행제'],['명지전문대학','명지전문대학'],['','']])
    assert.equal(C.official(raw),name,raw);
  assert.equal(C.official('연세대','미래'),'연세대학교(미래캠퍼스)');
});
test('수강개월: 합격연도 1월까지만 세고, 시작월을 모르면 비운다(명단으로 한꺼번에 올린 학생은 등록일을 시작월로 보지 않는다)',()=>{
  const e=(category,day)=>({category,day:day+'T09:00:00',note:''});
  assert.equal(C.monthsOf(p('1','가',{status:'등록',base:{started:'2026-03'}}),2027,'2027-06-01'),11);
  const own=p('2','나',{status:'등록',events:[e('수강반','2026-09-01'),e('수강반','2026-04-02'),e('신규상담','2026-03-20')]});assert.equal(C.startOf(own),'2026-04');assert.equal(C.monthsOf(own,2027,T),9);
  const list=p('3','다',{status:'등록',events:[e('수강반','2026-12-01'),e('신규등록','2026-12-01')]});assert.equal(C.startOf(list),'');assert.equal(C.monthsOf(list,2027,T),'');
  assert.equal(C.monthsOf(p('4','라',{base:{started:'2027-03'}}),2027,'2027-06-01'),'');
});
test('CSV: 수식으로 읽히는 칸을 막고 따옴표를 지킨다',()=>{assert.equal(C.csv([['=1+1','가"나',3]]),'\ufeff"\'=1+1","가""나","3"');});
