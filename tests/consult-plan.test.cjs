// 상담 접수 항목·연락일·합격자 자료 양식(academy/consult-plan.js). 합성 학생만 사용한다.
const {test}=require('node:test'),assert=require('node:assert/strict');
const C=require('../academy/consult-plan.js');
const T='2026-12-23',p=(id,name,more={})=>({id,name,branch:'부평',status:'상담',created:'2026-12-01T09:00:00',events:[],applications:[],...more});

test('접수 항목: 아는 것만 받고 형식을 맞춘다 · 받은 칸만 돌려준다',()=>{
  assert.deepEqual(C.clean({school:' 가상  대학교 ',toeic:'６２０점',english:'3등급',math:'',gpa:'3.8 / 4.5',started:'2026-03'}),{school:'가상 대학교',gpa:'3.8/4.5',toeic:620,english:3,math:'',started:'2026-03'});
  assert.deepEqual(C.clean({}),{});assert.deepEqual(C.clean({gpa:'92.5/100'}),{gpa:'92.5/100'});assert.deepEqual(C.clean({gpa:'4.1'}),{gpa:'4.1'},'만점을 몰라도 4.5 이하는 그대로 둔다');
  for(const [bad,text] of [[{toeic:'622'},/5점 단위/],[{toeic:'1000'},/990/],[{english:'10'},/1~9/],[{gpa:'4.8/4.5'},/평점/],[{gpa:'92'},/92\/100/],[{path:'대학'},/목록/],[{started:'2026-13'},/시작월/],[{school:'가상대 000-0000-0001'},/전화번호/],[{other:'가'.repeat(201)},/200자/]])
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
  for(const v of ['25.3~26.1','2025-03-02','2025년 3월','25/03 ~','45718','25년도 3월 개강',"'25.3~"])assert.equal(start(v).info.started,'2025-03',v);
  for(const v of ['3월','25.1'])assert.deepEqual(start(v),{info:{},bad:['수강 시작월']},v+': 25.1은 숫자 칸의 25.10일 수도 있다');
  for(const v of ['3.2~12.1','10.5~12.3','12.1','99.3~','1개월 25.3'])assert.deepEqual(start(v),{info:{},bad:['수강 시작월']},v+': 연도로 시작하지 않으면 월.일을 연.월로 읽지 않는다');
  assert.equal(start('25.1~25.12').info.started,'2025-01');
  assert.deepEqual(C.read({csat:'영3 수4'}).info,{english:3,math:4});assert.deepEqual(C.read({csat:'영어 2등급'}).info,{english:2});
  assert.deepEqual(C.read({csat:'3등급',other:'노베이스'}).info,{other:'노베이스 · 수능 3등급'},'과목을 모르면 지어내지 않고 기타로 남긴다');
  assert.deepEqual(C.read({csat:'국3 영2 수4'}).info,{english:2,math:4});assert.deepEqual(C.read({csat:'국3영2수4'}).info,{english:2,math:4});
  for(const v of ['점수 3','외국어영역 2','지수2'])assert.deepEqual(C.read({csat:v}).info,{other:'수능 '+v},v+': 다른 낱말 속의 영·수는 과목이 아니다');
  assert.deepEqual(C.read({csat:'영어 2 수학 87점'}).info,{english:2,other:'수능 영어 2 수학 87점'},'읽지 못한 숫자가 남으면 원문도 남긴다');
  assert.deepEqual(['전문대졸','전문대 2학년','학은제','4년제 휴학','대졸','해외대'].map(v=>C.read({path:v}).info.path),['전문대 졸업(예정)','전문대 재학','학점은행제','4년제 재학·수료','4년제 졸업(예정)','해외 대학']);
  assert.equal(C.read({path:'전문학사'}).info.path,'전문대 졸업(예정)');
  for(const v of ['4년제 중퇴','전문대 자퇴','대학 제적','대학원 졸업','고졸'])assert.deepEqual(C.read({path:v}),{info:{},bad:['학력']},v+': 목록에 없는 학력은 짐작하지 않는다');
  assert.deepEqual(C.read({school:'가상대학교',major:'경영학과',toeic:'없음',gpa:'-'}),{info:{school:'가상대학교',major:'경영학과'},bad:[]});
  assert.deepEqual(C.read({toeic:'육백',gpa:'상위'}).bad,['토익','평점']);assert.deepEqual(C.read({gpa:'38'}),{info:{},bad:['평점']},'3.8을 38로 적은 칸');assert.deepEqual(C.read({toeic:'0'}),{info:{},bad:[]});
  assert.equal(C.clean({other:'토익 650(2024.5) · 국3 영2 수4 · 2025.3.2 상담'}).other,'토익 650(2024.5) · 국3 영2 수4 · 2025.3.2 상담','점수와 날짜는 전화번호가 아니다');
});
test('오늘 연락할 학생: 늦은 것부터, 미등록은 제외 · 연락일이 없는 진행 중 학생',()=>{
  const people=[p('1','가상하나',{lead:{state:'상담 중',next:'2026-12-23'}}),p('2','가상둘',{lead:{state:'등록 예정',next:'2026-12-20'}}),p('3','가상셋',{lead:{state:'상담 중',next:'2026-12-24'}}),
    p('4','가상넷'),p('5','가상다섯',{lead:{state:'미등록',next:'2026-12-01'}}),p('6','가상여섯',{lead:{state:'보류'}}),p('8','가상여덟',{created:'2026-09-01T09:00:00'}),p('7','가상일곱',{status:'등록',lead:{next:'2026-12-22'}})];
  assert.deepEqual(C.due(people,T).map(x=>x.id),['2','7','1']);assert.deepEqual(C.undated(people,T).map(x=>x.id),['4'],'두 달 넘은 접수는 세지 않는다');
  assert.equal(C.stateOf(people[3]),'상담 중','예전 기록은 상담 중으로 본다');assert.equal(C.stateOf(people[7]),'');
  assert.deepEqual(people.filter(C.open).map(x=>x.id),['1','2','3','4','6','8']);
});
test('숨긴 학생: 연락할 학생과 상담 목록에서 빠지지만 약속은 남고, 다시 등록하면 숨긴 것이 아니다',()=>{
  const away=p('1','가상하나',{hidden:'2026-12-20',lead:{state:'상담 중',next:'2026-12-22'}}),bare=p('2','가상둘',{hidden:'2026-12-20'}),left=p('3','가상셋',{hidden:'2026-12-20',status:'퇴원'}),back=p('4','가상넷',{hidden:'2026-12-20',status:'등록',lead:{next:'2026-12-22'}});
  assert.deepEqual([away,bare,left,back,p('5','가상다섯')].map(C.hidden),[true,true,true,false,false],'예전 화면에서 다시 등록하면 표시가 남아도 재원생이다');
  const later=(...list)=>C.hidden(p('8','가상여덟',{hidden:'2026-12-20',status:'휴원',events:list.map(category=>({category}))}));  // 이력은 새 것이 앞에 있다
  assert.deepEqual([later('휴원','수강반','숨김'),later('숨김','퇴원','수강반'),later('메모','숨김','수강반'),later('숨김','수강반','숨김')],[false,true,true,true],'예전 화면에서 다시 등록했다가 휴원·퇴원한 학생은 숨긴 학생이 아니다. 그 뒤에 다시 숨기면 숨긴 학생이다');
  assert.deepEqual([away,bare,back].map(C.open),[false,false,false]);assert.deepEqual(C.due([away,back],T).map(x=>x.id),['4']);assert.deepEqual(C.undated([away,bare],T),[]);assert.equal(C.nextOf(away),'');
  assert.equal(C.talk(away,{note:'가상 문의'},'2026-12-21'),'가상 문의');assert.deepEqual(away.lead,{state:'상담 중',next:'2026-12-22'},'숨긴 채로 내용만 남겨도 앞으로의 약속은 지우지 않는다');
  assert.equal(C.turn(away,'보류'),'상담 중 → 보류');assert.deepEqual(away.lead,{state:'보류',next:'2026-12-22'});
  const won=[{year:2027,school:'가상갑대',department:'가상경영',track:'일반',state:'합격'}];assert.equal(C.results([p('6','가상여섯',{hidden:'2026-12-20',status:'퇴원',applications:won})],2027,T).length,2,'합격자 자료에는 그대로 남는다');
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
  assert.equal(C.official('연세대','미래'),'연세대학교(미래캠퍼스)');assert.equal(C.official('한양대','에리카'),'한양대학교(ERICA캠퍼스)');
  for(const [raw,name] of [['서울교대','서울교육대학교'],['서울예대','서울예술대학교'],['명지전문대','명지전문대학'],['항공대','한국항공대학교'],['한국항공대','한국항공대학교'],['인하공전','인하공업전문대학'],['건대 글로컬','건국대학교(글로컬캠퍼스)'],['건국대글로컬','건국대학교(글로컬캠퍼스)'],['한양대(에리카)','한양대학교(ERICA캠퍼스)'],['동국대 와이즈','동국대학교(WISE캠퍼스)'],['한국외대(글)','한국외국어대학교(글로벌캠퍼스)'],['유한대(2년제)','유한대학교'],['전남대 여수캠퍼스','전남대학교(여수캠퍼스)'],['동의대','동의대학교']])
    assert.equal(C.official(raw),name,raw);
  // 원문 칸이 없는 전적대를 그럴듯한 다른 이름으로 바꾸지 않는다
  for(const raw of ['가상대 경영학과','가상대(경영)','가상대 경영대','이대','성대','금오공대','한국체대','해외대','전문대','명지대(자연)'])assert.equal(C.official(raw),raw,raw);
});
test('수강개월: 합격연도 1월까지만 세고, 시작월을 모르면 비운다(명단으로 한꺼번에 올린 학생은 등록일을 시작월로 보지 않는다)',()=>{
  const e=(category,day)=>({category,day:day+'T09:00:00',note:''});
  assert.equal(C.monthsOf(p('1','가',{status:'등록',base:{started:'2026-03'}}),2027,'2027-06-01'),11);
  const own=p('2','나',{status:'등록',events:[e('수강반','2026-09-01'),e('수강반','2026-04-02'),e('신규상담','2026-03-20')]});assert.equal(C.startOf(own),'2026-04');assert.equal(C.monthsOf(own,2027,T),9);
  const list=p('3','다',{status:'등록',events:[e('수강반','2026-12-01'),e('신규등록','2026-12-01')]});assert.equal(C.startOf(list),'');assert.equal(C.monthsOf(list,2027,T),'');
  assert.equal(C.monthsOf(p('4','라',{base:{started:'2027-03'}}),2027,'2027-06-01'),'');
  const moved=note=>p('5','마',{status:'등록',events:[...(note?[e('수강반','2026-09-01')]:[]),{...e('수강반','2026-06-10'),note:'미배정'},e('분원 이관','2026-06-10'),e('신규상담','2026-06-01')]});
  assert.equal(C.startOf(moved(true)),'2026-09','이관하며 반을 비운 기록은 등록이 아니다');assert.equal(C.startOf(moved(false)),'');
});
test('연락 기록: 바꾼 것만 받아 고치고 이력 글을 돌려준다 · 바뀐 것이 없으면 빈 글',()=>{
  const row=lead=>p('1','가상하나',lead?{lead}:{}),talk=(lead,data,more={})=>{const r={...row(lead),...more},text=C.talk(r,data,T);return [text,r.lead];};
  assert.deepEqual(talk({state:'상담 중'},{note:' 가상 통화 ',next:'2026-12-30',state:'등록 예정'}),['가상 통화 · 상담 중 → 등록 예정 · 다음 연락 12/30',{state:'등록 예정',next:'2026-12-30'}]);
  assert.deepEqual(talk({state:'상담 중',next:'2026-12-20'},{note:'통화'}),['통화',{state:'상담 중'}],'지난 약속은 상담 내용을 남기면 끝난다');
  assert.deepEqual(talk({state:'상담 중',next:'2026-12-30'},{note:'통화'})[1],{state:'상담 중',next:'2026-12-30'},'앞으로의 약속은 그대로');
  for(const data of [{},{next:''},{state:'상담 중'},{note:'  '}])assert.deepEqual(talk({state:'상담 중'},data),['',{state:'상담 중'}],JSON.stringify(data));
  for(const [data,text] of [[{next:'2026-12-22'},/오늘이나 그 뒤/],[{next:'내일'},/오늘이나 그 뒤/],[{state:'없는 상태'},/진행 상태/],[{note:'가'.repeat(2001)},/2,000자/]])assert.throws(()=>talk({state:'상담 중'},data),text);
  assert.deepEqual(talk(undefined,{note:'재원생 상담',next:'2026-12-30'},{status:'등록'})[1],{next:'2026-12-30'},'재원생에게는 진행 상태가 없다');
});
test('연락 기록: 미등록으로 끝낸 학생에게 연락일을 잡으면 상담을 다시 시작한다 · 미등록과 연락일을 함께 보내면 멈춘다',()=>{
  const r=p('1','가상하나',{lead:{state:'미등록'}});
  assert.equal(C.talk(r,{note:'다시 준비',next:'2026-12-30'},T),'다시 준비 · 미등록 → 상담 중 · 다음 연락 12/30');assert.deepEqual(r.lead,{state:'상담 중',next:'2026-12-30'});
  assert.throws(()=>C.talk(r,{state:'미등록',next:'2026-12-31'},T),/미등록으로 끝내면/);assert.deepEqual(r.lead,{state:'상담 중',next:'2026-12-30'},'멈추면 그대로');
  assert.equal(C.talk(r,{state:'미등록'},T),'상담 중 → 미등록');assert.deepEqual(r.lead,{state:'미등록'});
  assert.equal(C.talk(r,{note:'안부만 물음'},T),'안부만 물음');assert.deepEqual(r.lead,{state:'미등록'},'내용만 남기면 미등록 그대로');
  assert.equal(C.turn(r,'보류'),'미등록 → 보류');assert.equal(C.turn(r,'보류'),'');assert.equal(C.turn(p('2','가상둘',{status:'등록'}),'보류'),'');
});
test('다음 연락일: 예전 화면에서 등록해 남은 상담 때의 약속은 없는 것으로 본다',()=>{
  const left=p('1','가상하나',{status:'등록',lead:{state:'등록 예정',next:'2026-12-01'}}),own=p('2','가상둘',{status:'등록',lead:{next:'2026-12-20'}});
  assert.equal(C.nextOf(left),'');assert.equal(C.nextOf(own),'2026-12-20');assert.deepEqual(C.due([left,own],T).map(x=>x.name),['가상둘']);
  C.talk(left,{note:'재원생 상담'},T);assert.equal(left.lead,undefined,'상담을 남기면 정리된다');
});
test('CSV: 수식으로 읽히는 칸을 막고 따옴표를 지킨다',()=>{assert.equal(C.csv([['=1+1','가"나',3]]),'\ufeff"\'=1+1","가""나","3"');});
