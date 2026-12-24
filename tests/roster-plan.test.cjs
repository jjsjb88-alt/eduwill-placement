// 명단 대조(academy/roster-plan.js). 합성 학생만 사용한다.
const {test}=require('node:test'),assert=require('node:assert/strict');
const {plan,choose,toSave,tailOf,ownName,entryKey,readTails,findTails,samePerson,present}=require('../academy/roster-plan.js');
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
test('숨긴 학생도 같은 학생으로 알아보고, 숨긴 학생이라고 알려 준다',()=>{
  const people=[p('S1','가상하나','0001','A반','퇴원',{hidden:'2026-12-20'}),p('S2','가상둘','','A반','퇴원',{hidden:'2026-12-20'})];
  const {items,missing}=plan([{name:'가상하나',tail:'0001',classroom:'A반'},{name:'가상둘',tail:'0002',classroom:'A반'}],people);
  assert.deepEqual([items[0].kind,items[0].id],['back','S1']);assert.match(items[0].note,/^숨긴 학생 · 퇴원 → 등록/);
  assert.equal(items[1].kind,'ask');assert.match(items[1].options[0].label,/숨긴 학생/);assert.equal(missing.length,0);
});
test('배치상담 명단에서 그만둔 학생만 뺀다: 숨긴 학생과 완전히 삭제한 학생',()=>{
  const m=(k,name,tail,more={})=>({id:H(k),name,tail,...more}),gone={hidden:'2026-12-20',events:[{category:'숨김'}]},left=(id,name,tail,more={})=>p(id,name,tail,'A반','퇴원',{...gone,...more});
  const list=[m('1','가상하나','0001'),m('2','가상둘','0002'),m('3','가상셋','0003',{erased:true}),m('4','가상넷','')],ids=people=>present(list,people).map(x=>x.id[0]).join('');
  assert.equal(ids([]),'124','명부에 없는 학생은 남기고, 완전히 삭제한 학생은 뺀다');
  assert.equal(ids([left('S1','가상하나','9999',{placement:H('1')}),left('S2','가상 둘','0002')]),'4','연결했거나 이름과 뒷자리가 같은 숨긴 학생');
  assert.equal(ids([left('S1','가상하나','',{}),left('S4','가상넷','0004')]),'124','이름만 같은 숨긴 학생으로는 빼지 않는다');
  // 한 사람의 기록이 둘이고 하나만 숨겼으면 다니는 기록이 있으므로 남긴다
  const twin=left('S1','가상하나','0001',{placement:H('1')});
  assert.equal(ids([twin,p('S5','가상하나','0001','A반')]),'124','이름과 뒷자리가 같은 재원생');
  assert.equal(ids([twin,p('S5','가상하나','','A반')]),'124','뒷자리를 아직 넣지 않은 재원생');
  assert.equal(ids([twin,p('S5','가상하나','0055','A반')]),'24','이름만 같고 뒷자리가 다른 재원생은 다른 사람');
  assert.equal(ids([twin,p('S5','가상하나','','A반','등록',{placement:H('9')})]),'24','다른 배치상담 기록에 연결된 재원생도 다른 사람');
  // 완전히 삭제한 뒤 다시 등록하면 돌아온다
  assert.equal(ids([p('S6','가상셋','0003','A반')]),'1234');assert.equal(ids([p('S6','가상셋이','0077','A반','등록',{placement:H('3')})]),'1234');
  // 숨김을 모르는 예전 화면에서 다시 등록했다가 휴원한 학생은 숨긴 학생이 아니다
  assert.equal(ids([p('S1','가상하나','0001','A반','휴원',{hidden:'2026-12-20',events:[{category:'휴원'},{category:'수강반'},{category:'숨김'}]})]),'124');
});
test('같은 사람: 이름(이름 뒤 표시는 떼고)과 뒷자리가 모두 같을 때만',()=>{
  assert.equal(samePerson({name:'가상하나(반수)',tail:'0001'},{name:'가상 하나',tail:'0001'}),true);
  assert.equal(samePerson({name:'가상하나',tail:'0001'},{name:'가상하나',tail:'0002'}),false);assert.equal(samePerson({name:'가상하나',tail:''},{name:'가상하나',tail:''}),false,'둘 다 뒷자리가 없으면 알 수 없다');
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
test('입실할 때는 명단 이름 뒤의 구분 표시를 보지 않는다',()=>{
  for(const name of ['가상하나',' 가상 하나 ','가상하나2','가상하나 B','가상하나(주말)','가상하나2 (주말)','가상하나-월수'])assert.equal(ownName(name),'가상하나',name);
  assert.equal(ownName('Kim Test 2'),'kimtest2','한글 이름이 아니면 그대로');assert.equal(ownName('가2'),'가2');assert.equal(ownName(''),'');
  assert.equal(entryKey('가상 하나2','0001'),entryKey('가상하나','0001'));assert.notEqual(entryKey('가상하나','0001'),entryKey('가상하나','0002'));
});
test('뒷자리가 없는 학생 찾기: 한 사람이 분명할 때만 채운다',()=>{
  const dir=(...rows)=>rows.map(([k,name,tail])=>({id:H(k),name,tail}));
  const find=(people,list,ids=['S1'])=>{const r=findTails(people.filter(x=>ids.includes(x.id)),people,list);return [r.found.map(x=>x.name+' '+x.tail),r.unsure,r.none];};
  const me=p('S1','가상하나','','A반');
  assert.deepEqual(find([me],dir(['1','가상 하나','0001'],['2','가상둘','0002'])),[['가상하나 0001'],[],[]],'띄어쓰기는 무시');
  assert.deepEqual(find([me],dir(['1','가상하나','0001'],['2','가상하나','0002'])),[[],['가상하나'],[]],'명단에 같은 이름이 둘');
  assert.deepEqual(find([me],dir(['1','가상하나','0001'],['2','가상하나',''])),[[],['가상하나'],[]],'한 명은 번호가 없어도 누구인지 모른다');
  assert.deepEqual(find([me],dir(['1','가상하나',''],['2','가상둘','0002'])),[[],[],['가상하나']],'번호가 없음');
  // 분원에 이름이 같은 다른 학생이 있을 때
  assert.deepEqual(find([me,p('S2','가상하나','','B반')],dir(['1','가상하나','0001'])),[[],['가상하나'],[]],'누구의 번호인지 모른다');
  assert.deepEqual(find([me,p('S2','가상하나','0001','B반','퇴원')],dir(['1','가상하나','0001'])),[[],[],['가상하나']],'이미 다른 학생의 번호');
  assert.deepEqual(find([me,p('S2','가상하나','0002','B반')],dir(['1','가상하나','0001'],['2','가상하나','0002'])),[['가상하나 0001'],[],[]],'남은 하나');
  assert.deepEqual(find([me,p('S2','가상하나','','B반','등록',{placement:H('1')})],dir(['1','가상하나','0001'],['2','가상하나','0002'])),[['가상하나 0002'],[],[]],'다른 학생에게 연결된 기록은 뺀다');
  // 이미 연결한 학생은 이름이 달라도 그 기록만 본다
  const linked=p('S1','가상하나','','A반','등록',{placement:H('3')});
  assert.deepEqual(find([linked,p('S2','가상하나','','B반')],dir(['1','가상하나','0001'],['3','가상한나','0003'])),[['가상하나 0003'],[],[]]);
  assert.deepEqual(find([linked],dir(['1','가상하나','0001'],['3','가상하나',''])),[[],[],['가상하나']],'연결된 기록에 번호가 없으면 다른 기록을 쓰지 않는다');
  assert.deepEqual(find([linked,p('S2','가상하나','0002','A반')],dir(['3','가상하나','0003'])),[[],['가상하나'],[]],'같은 반의 같은 이름은 이름만 적는 줄로 가릴 수 없다');
  // 명단에 구분 표시를 붙여 둔 학생
  const two=[me,p('S2','가상하나2','','A반')];
  assert.deepEqual(find(two,dir(['1','가상하나','0001']),['S1','S2']),[[],['가상하나','가상하나2'],[]],'표시를 떼면 이름이 같다');
  assert.deepEqual(find([p('S1','가상하나2','','A반'),p('S2','가상하나','0002','A반')],dir(['1','가상하나','0001'],['2','가상하나','0002'])),[['가상하나2 0001'],[],[]],'남은 하나');
});
test('뒷자리 명단 읽기: 이름에 숫자가 든 학생의 번호를 다른 학생에게 넣지 않는다',()=>{
  const read=(text,...names)=>{const people=names.map((name,i)=>({id:'S'+(i+1),name})),r=readTails(text,people);return [[...r.found].map(([id,tail])=>people.find(p=>p.id===id).name+' '+tail),r.missing,r.ambiguous,r.invalid];};
  const two=['가상하나','가상하나2','가상두리'],got=(line,...want)=>assert.deepEqual(read(line,...two),[want,[],[],[]],line);
  got('가상하나2 0001','가상하나2 0001');got('가상하나2 000-0000-0001','가상하나2 0001');got('가상하나 2 0001','가상하나2 0001');
  got('가상하나 2001','가상하나 2001');got('가상하나 2345-0001','가상하나 0001');got('가상하나2001','가상하나 2001');
  for(const line of ['가상하나2 0001','가상하나2 000-0000-0001'])assert.deepEqual(read(line,'가상하나'),[[],['가상하나2'],[],[]],'반에 없는 이름: '+line);
  // 여러 가지 적는 방식
  for(const line of ['가상 두리 0003','가상두리0003','가상두리, 000 0000 0003','1. 가상두리 0003','12 가상두리 0003','0003 가상두리','가상두리\t000-0000-0003','가상두리(0003)','가상두리 +82-10-0000-0003','가상두리　０００３','가상두리: 000–0000–0003','가상두리 - 0003','가상두리\t1000000003','가상두리 5678-0003'])got(line,'가상두리 0003');
  assert.deepEqual(read('가상하나 0001\n\n가상두리 0003\r\n가상하나 0002',...two)[0],['가상하나 0002','가상두리 0003'],'같은 학생은 마지막 줄');
  // 읽을 수 없는 줄은 이름만 알리고 저장하지 않는다
  for(const line of ['가상하나','가상하나 001','가상하나 000-0000-0001 000-0000-9999','가상하나 0001 2','가상하나 20050101','가상하나 050101','0001 가상하나 0002'])assert.deepEqual(read(line,...two),[[],[],[],['가상하나']],line);
  assert.deepEqual(read('0001\n없는이름 000-0000-0002\n가상하나 000-0000-0001(모)',...two),[[],['없는이름','가상하나(모)'],[],['(이름 없음)']]);
  assert.deepEqual(read('가상하나 0001','가상하나','가상 하나'),[[],[],['가상하나'],[]],'이름이 같은 학생이 둘');
  // 비슷한 이름을 모든 조합으로 섞어도 다른 학생에게 번호가 가지 않는다(반에 없는 학생의 줄이면 아무에게도 가지 않는다)
  const names=['가하','가하2','가하(3)','가하 B','가하나'],ways=[(n,t)=>n+' '+t,(n,t)=>n+t,(n,t)=>n+'\t'+t,(n,t)=>n+'('+t+')',(n,t)=>'3. '+n+' '+t,(n,t)=>'12\t'+n+'\t000-0000-'+t,(n,t)=>t+' '+n,(n,t)=>n+' 000-0000-'+t,(n,t)=>n+' 000 0000 '+t,(n,t)=>n+'000-0000-'+t,(n,t)=>n+' 5678-'+t,(n,t)=>n+' 5678'+t];
  for(let set=1;set<1<<names.length;set++)for(const name of names)for(const way of ways){
    const mine=names.filter((_,i)=>set>>i&1),line=way(name,'2001'),people=mine.map(n=>({id:n,name:n}));
    assert.deepEqual([...readTails(line,people).found],mine.includes(name)?[[name,'2001']]:[],mine.join('|')+' ← '+line);
  }
});
