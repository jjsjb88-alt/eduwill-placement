// 명단 대조(academy/roster-plan.js). 합성 학생만 사용한다.
const {test}=require('node:test'),assert=require('node:assert/strict');
const {plan,choose,toSave,tailOf}=require('../academy/roster-plan.js');
const p=(id,name,tail,classroom,status='등록',more={})=>({id,name,tail,classroom,status,branch:'부평',...more});
const kinds=(rows,people,dir)=>plan(rows,people,dir).items.map(x=>x.kind);
const H=c=>c.repeat(64);

test('전화번호는 끝 4자리만 쓴다',()=>{
  assert.equal(tailOf('010-0000-0012'),'0012');assert.equal(tailOf(1000000012),'0012');assert.equal(tailOf('12'),'');
});
test('이름과 뒷자리가 같으면 같은 학생: 이동·복귀·등록·그대로',()=>{
  const people=[p('S1','가상하나','0001','A반'),p('S2','가상둘','0002','B반'),p('S3','가상셋','0003','A반','퇴원'),p('S4','가상넷','0004','','상담')];
  const {items}=plan([{name:'가상 하나',tail:'010-0000-0001',classroom:'A 반'},{name:'가상둘',tail:'0002',classroom:'A반'},{name:'가상셋',tail:'0003',classroom:'A반'},{name:'가상넷',tail:'0004',classroom:'A반'},{name:'가상새로',tail:'0009',classroom:'A반'}],people);
  assert.deepEqual(items.map(x=>[x.kind,x.id]),[['same','S1'],['move','S2'],['back','S3'],['enroll','S4'],['new','']]);
  assert.match(items[1].note,/B반 → A반/);assert.match(items[2].note,/퇴원 → 등록/);
});
test('이름만 같으면 직원이 고른다 · 같은 반의 뒷자리 없는 학생 한 명은 이어 준다',()=>{
  assert.deepEqual(kinds([{name:'가상하나',tail:'0001',classroom:'A반'}],[p('S1','가상하나','','A반')]),['update']);
  assert.deepEqual(kinds([{name:'가상하나',tail:'0001',classroom:'A반'}],[p('S1','가상하나','','B반')]),['ask']);
  assert.deepEqual(kinds([{name:'가상하나',tail:'',classroom:'B반'}],[p('S1','가상하나','0001','A반')]),['ask']);
  assert.deepEqual(kinds([{name:'가상하나',tail:'0001',classroom:'A반'}],[p('S1','가상하나','','A반'),p('S2','가상하나','','B반')]),['ask'],'이름이 같은 학생이 둘이면 묻는다');
  const other=plan([{name:'가상하나',tail:'0001',classroom:'A반'}],[p('S1','가상하나','9999','A반')]).items[0];
  assert.equal(other.kind,'ask','번호가 바뀐 같은 학생일 수 있어 묻는다');assert.match(other.note,/뒷자리가 다른/);assert.equal(other.options.length,1);
});
test('이름이 같은 학생이 명단에 따로 있으면(뒷자리가 다름) 묻지 않고 새 학생 · 고쳐 고를 수는 있다',()=>{
  const people=[p('S1','가상하나','0001','A반')],rows=[{name:'가상하나',tail:'0002',classroom:'A반'},{name:'가상하나',tail:'0001',classroom:'A반'}];
  const {items}=plan(rows,people);
  assert.deepEqual(items.map(x=>x.kind),['new','same']);assert.match(items[0].note,/다른 학생/);assert.equal(items[0].options.length,1);
  assert.deepEqual(toSave(items),[{row:1,name:'가상하나',tail:'0002',classroom:'A반',apart:['S1']}]);
  assert.deepEqual(toSave([choose(items[0],'S1',people)]).map(x=>[x.id,x.apart]),[['S1',undefined]]);
  assert.deepEqual(kinds(rows.slice(0,1),people),['ask'],'한 줄뿐이면 묻는다');
  assert.deepEqual(kinds(rows,[...people,p('S2','가상하나','','B반')]),['ask','same'],'뒷자리 없는 같은 이름이 남아 있으면 묻는다');
  assert.deepEqual(kinds(rows,[]),['new','new']);
});
test('같은 반에 뒷자리가 같고 이름만 다르면 오타인지 묻는다',()=>{
  const people=[p('S1','가상세찌','0003','A반'),p('S2','가상넷','0003','B반')],row={name:'가상셋',tail:'0003',classroom:'A반'};
  const item=plan([row],people).items[0];
  assert.equal(item.kind,'ask');assert.deepEqual(item.options.map(o=>o.id),['S1']);
  assert.equal(choose(item,'S1',people).kind,'same');
  assert.equal(plan([{...row,classroom:'C반'}],people).items[0].kind,'new','다른 반이면 우연히 같은 뒷자리로 본다');
});
test('고른 대로 바뀐다',()=>{
  const people=[p('S1','가상하나','','B반')],item=plan([{name:'가상하나',tail:'0001',classroom:'A반'}],people).items[0];
  assert.equal(choose(item,'',people).kind,'ask');
  const same=choose(item,'S1',people);assert.equal(same.kind,'move');assert.match(same.note,/B반 → A반 · 뒷자리 등록/);
  const fresh=choose(item,'new',people);assert.deepEqual(toSave([fresh]),[{row:1,name:'가상하나',tail:'0001',classroom:'A반',fresh:true}]);
  assert.deepEqual(toSave([choose(item,'skip',people),item]),[]);
});
test('이름이나 반 칸에 전화번호가 섞인 줄은 저장하지 않고 숫자를 가린다',()=>{
  const {items}=plan([{name:'가상하나 000',tail:'0000',classroom:'301 A반'},{name:'가상둘 010-0000',tail:'',classroom:'A반'},{name:'가상셋',tail:'0003',classroom:'000-0000-0003'},{name:'가상넷',tail:'0004',classroom:'2027 정규반 1'}],[]);
  assert.deepEqual(items.map(x=>x.kind),['new','skip','skip','new']);
  assert.ok(!/\d/.test(items[1].name)&&!/\d/.test(items[2].classroom));
});
test('구별할 수 없는 숫자와 전각 번호는 저장하지 않는다 · 이미 있는 반이면 네 자리 숫자도 받는다',()=>{
  const {items}=plan([{name:'가상하나',tail:'',classroom:'**** A반',odd:true},{name:'가상둘 ０００１１１１',tail:'',classroom:'A반'},{name:'가상셋',tail:'0003',classroom:'0005 A반'},{name:'가상넷',tail:'0004',classroom:'2027 정규반'},{name:'가상다섯',tail:'',classroom:'A반',theirs:true}],[]);
  assert.deepEqual(items.map(x=>x.kind),['skip','skip','skip','new','new']);assert.match(items[0].note,/구별할 수 없음/);assert.match(items[4].note,/보호자 번호/);
  assert.ok(items.slice(1,3).every(x=>!/[0-9０-９]/.test(x.name+x.classroom)),'숫자를 가린다');
  assert.deepEqual(kinds([{name:'가상셋',tail:'0003',classroom:'0900반'}],[p('S1','가상하나','0001','0900반')]),['new']);
});
test('이름이 같은 줄이 둘인데 한 줄에만 뒷자리가 있으면 뒷자리 없는 줄은 저장하지 않는다',()=>{
  for(const rows of [[{name:'가상하나',tail:'0001',classroom:'A반'},{name:'가상하나',tail:'',classroom:'특강반'}],[{name:'가상하나',tail:'',classroom:'특강반'},{name:'가상하나',tail:'0001',classroom:'A반'}]]){
    const {items}=plan(rows,[]);assert.deepEqual(items.map(x=>x.kind).sort(),['new','skip']);assert.equal(toSave(items)[0].tail,'0001');assert.match(items.find(x=>x.kind==='skip').note,/뒷자리를 넣어/);
  }
});
test('시트가 여러 장이면 재원생 현황을 먼저 고른다',()=>{
  const {rosterSheet}=require('../academy/roster-plan.js');
  assert.equal(rosterSheet(['업무','23 재원생현황','25 재원생현황','24 재원생현황','24 합격자명단(전적대포함)','25 퇴원생 명단']),'25 재원생현황');
  assert.equal(rosterSheet(['2026학년도 학생명부','2025학년도 학생명부']),'2026학년도 학생명부');assert.equal(rosterSheet(['Sheet1','Sheet2']),'Sheet1','알 수 없으면 첫 시트');
});
test('상담 정보: 비어 있는 칸만 채우고, 읽지 못한 칸은 알려 준다',()=>{
  const people=[p('S1','가상하나','0001','A반','등록',{base:{school:'가상대학교'}}),p('S2','가상둘','0002','A반','등록',{base:{school:'가상대학교',started:'2026-03'}})],info={school:'다른대학교',started:'26.3~27.1'};
  const {items}=plan([{name:'가상하나',tail:'0001',classroom:'A반',info},{name:'가상둘',tail:'0002',classroom:'A반',info},{name:'가상셋',tail:'0003',classroom:'A반',info:{toeic:'육백',started:'2026-05'}}],people);
  assert.deepEqual(items.map(x=>[x.kind,x.note,x.adds,x.bad]),[['update','상담 정보 추가',[['started','2026-03']],undefined],['same','',[],undefined],['new','',undefined,['토익']]],'채울 칸과 값, 읽지 못한 칸을 따로 알려 준다');
  assert.deepEqual(toSave(items).map(x=>x.info),[{school:'다른대학교',started:'2026-03'},{started:'2026-05'}]);
});
test('명단 안의 중복과 빈 줄은 건너뛴다',()=>{
  const {items}=plan([{name:'가상하나',tail:'0001',classroom:'A반'},{name:'가상 하나',tail:'0001',classroom:'A반'},{name:'가상하나',tail:'0001',classroom:'B반'},{name:'',tail:'0002',classroom:'A반'},{name:'가상둘',tail:'0002',classroom:''}],[]);
  assert.deepEqual(items.map(x=>x.kind),['new','skip','skip','skip','skip']);
  assert.match(items[2].note,/한 반만/);assert.match(items[4].note,/반 없음/);
});
test('두 줄이 같은 기존 학생을 가리키면 뒤 줄은 묻는다',()=>{
  const {items}=plan([{name:'가상하나',tail:'0001',classroom:'A반'},{name:'가상하나',tail:'',classroom:'A반'}],[p('S1','가상하나','0001','A반')]);
  assert.deepEqual(items.map(x=>x.kind),['same','ask']);
});
test('배치상담 명단과 이름·뒷자리가 같으면 연결한다(이미 연결된 기록은 제외)',()=>{
  const dir=[{id:H('1'),name:'가상하나',tail:'0001'},{id:H('2'),name:'가상둘',tail:'0002'},{id:H('3'),name:'가상셋',tail:'0003'},{id:H('4'),name:'가상셋',tail:'0003'}];
  const people=[p('S1','가상하나','0001','A반'),p('S2','다른학생','0008','A반','등록',{placement:H('2')})];
  const {items}=plan([{name:'가상하나',tail:'0001',classroom:'A반'},{name:'가상둘',tail:'0002',classroom:'A반'},{name:'가상셋',tail:'0003',classroom:'A반'}],people,dir);
  assert.deepEqual(items.map(x=>[x.kind,x.placement]),[['update',H('1')],['new',''],['new','']]);
  assert.match(items[0].note,/배치상담 연결/);
});
test('배치상담 명단에서 고른 학생은 연결 번호로 찾는다',()=>{
  const {items}=plan([{name:'가상하나',tail:'',classroom:'A반',placement:H('1')}],[p('S1','가상하나','0001','B반','등록',{placement:H('1')})]);
  assert.deepEqual([items[0].kind,items[0].id],['move','S1']);
});
test('명단에 나온 반의 재원생 중 빠진 학생을 알려 준다',()=>{
  const people=[p('S1','가상하나','0001','A반'),p('S2','가상둘','0002','A반'),p('S3','가상셋','0003','B반'),p('S4','가상넷','0004','A반','퇴원')];
  assert.deepEqual(plan([{name:'가상하나',tail:'0001',classroom:'A반'}],people).missing.map(x=>x.id),['S2']);
});
