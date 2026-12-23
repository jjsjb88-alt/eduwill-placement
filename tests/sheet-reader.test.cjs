// 엑셀·붙여넣기 명단 읽기(academy/sheet-reader.js). 합성 명단만 사용한다.
const {test}=require('node:test'),assert=require('node:assert/strict'),{readFileSync}=require('node:fs'),vm=require('node:vm'),{join}=require('node:path');
const window={};vm.runInNewContext(readFileSync(join(__dirname,'../academy/sheet-reader.js'),'utf8'),{window,TextDecoder,Response,Blob,Error});
const plain=v=>JSON.parse(JSON.stringify(v)),rows=v=>plain(window.rosterRows(v)),text=v=>plain(window.rosterText(v)).list,others=v=>plain(window.rosterText(v)).others,tails=v=>plain(window.tailLines(v));

test('명부 파일: 이름·학생 휴대폰·반 열을 찾고 끝 4자리만 쓴다 · 보호자 번호는 쓰지 않는다',()=>{
  assert.deepEqual(rows([['번호','이름','반','학생 휴대폰','보호자 연락처'],['1','가상하나','A반','000-0000-0001','000-0000-9999'],['2','가상둘','B반','',''],['','','','','']]).list,
    [{name:'가상하나',tail:'0001',classroom:'A반'},{name:'가상둘',tail:'',classroom:'B반'}]);
  assert.deepEqual(rows([['이름','보호자 연락처'],['가상하나','000-0000-9999']]).list,[{name:'가상하나',tail:'',classroom:''}]);
  assert.deepEqual(rows([['12월 재원생'],['성명','수강반'],['가상하나','A반']]).list,[{name:'가상하나',tail:'',classroom:'A반'}],'제목 줄이 있어도 읽는다');
  assert.deepEqual(rows([['가상하나','00000000001'],['가상둘','00000000002']]).list.map(x=>x.tail),['0001','0002'],'머리글 없음');
});
test('붙여넣기: 머리글 위에 제목·합계 줄이 있어도 표로 읽는다 · 위에 학생이 있으면 함께 읽고, 읽지 않은 줄은 알려 준다',()=>{
  const title='2026 재원생현황\t\t\n총원\t2\t기준일\t2026-12-01\n번호\t성명\t연락처\t부모님 연락처\t반\t전적대학교\t학과\n1\t가상하나\t000-0000-0001\t000-0000-0999\tA반\t가상대학교\t경영학과';
  assert.deepEqual(text(title),[{name:'가상하나',tail:'0001',classroom:'A반',info:{school:'가상대학교',major:'경영학과'}}]);
  const list=text('가상앞\t010-0000-0007\tB반\n이름\t휴대폰\t반\n가상뒤\t010-0000-0008\tB반');
  assert.deepEqual(list.map(r=>[r.name,r.tail]),[['가상앞','0007'],['가상뒤','0008']]);assert.deepEqual(others(title),['2026 재원생현황','총원 2 기준일 2026-12-01']);
  const both=[{name:'가상앞',tail:'0007',classroom:'B반'},{name:'가상뒤',tail:'0008',classroom:'B반'}],bare=both.map(r=>({...r,tail:''}));
  assert.deepEqual(text('가상앞\t0007\tB반\n이름\t뒷자리\t반\n가상뒤\t0008\tB반'),both,'뒷자리만 적은 줄');
  assert.deepEqual(text('가상앞\tB반\n이름\t반\n가상뒤\tB반'),bare,'반만 적은 줄');
  assert.deepEqual(text('가상앞,0007,B반\n이름\t뒷자리\t반\n가상뒤\t0008\tB반'),both,'쉼표로 적은 줄');
  assert.deepEqual(text('가상앞\t000-0000-9999\t000-0000-0007\tB반\n이름\t보호자 연락처\t학생 휴대폰\t반\n가상뒤\t000-0000-9998\t000-0000-0008\tB반'),both,'머리글 위의 줄에서도 보호자 번호를 쓰지 않는다');
});
test('명단: 제목·담임·합계 줄은 학생으로 읽지 않고 알려 준다 · 표를 이어 붙여 다시 나온 머리글은 건너뛴다',()=>{
  const one={name:'가상하나',tail:'0001',classroom:'A반'},sheet='A반 재원생현황\t\t\n담임\t가상강사\tA반\n총원\t1200\t\n성명\t연락처\t반\n가상하나\t000-0000-0001\tA반\n합계\t32명\t';
  assert.deepEqual(text(sheet),[one]);assert.deepEqual(others(sheet),['A반 재원생현황','담임 가상강사 A반','총원 1200','합계 32명']);
  const file=plain(window.rosterRows([['번호','이름','휴대폰','반'],['1','가상하나','000-0000-0001','A반'],['합계','1','','']]));assert.deepEqual([file.list,file.others],[[one],['합계 1']]);
  assert.deepEqual(text('이름\t휴대폰\t반\n가상하나\t000-0000-0001\tA반\n이름\t휴대폰\t반\n가상두리\t000-0000-0002\tB반').map(r=>r.name),['가상하나','가상두리']);
  assert.deepEqual(text('이름\t휴대폰\t반\n정원\t000-0000-0001\tA반'),[{...one,name:'정원'}],'합계 줄과 이름이 같은 학생');
  assert.deepEqual(others('가상하나 000-0000-0001 A반'),[]);
});
test('재원생 현황: 전적대학교·학과·수강기간을 함께 읽는다 · 희망 학과나 최근 점수와 섞지 않는다',()=>{
  const list=rows([['2026 재원생현황'],[],['번호','성명','반','연락처','전적대학교','학과','수강기간','희망 학과','시작 토익','최근 토익'],['1','가상하나','A반','000-0000-0001','가상대학교','경영학과','26.3~27.1','가상영문','620','800'],['2','가상둘','A반','000-0000-0002','','','','','','']]).list;
  assert.deepEqual(list[0].info,{school:'가상대학교',major:'경영학과',toeic:'620',started:'26.3~27.1'});assert.equal(list[1].info,undefined);
  assert.equal(rows([['이름','휴대폰','학과'],['가상하나','000-0000-0001','경영']]).list[0].info,undefined,'전적대 열이 없으면 학과가 무엇인지 알 수 없다');
  assert.deepEqual(rows([['이름','휴대폰','전적대 학과','수능 영어','수능 수학','토익','토익'],['가상하나','000-0000-0001','경영','3','4','620','700']]).list[0].info,{major:'경영',english:'3',math:'4'},'같은 열이 둘이면 쓰지 않는다');
});
test('명부 파일: 번호 열이 여럿이거나 이름 열이 없으면 멈춘다',()=>{
  assert.throws(()=>rows([['이름','휴대폰','연락처'],['가상하나','000-0000-0001','000-0000-0002']]),/전화번호 열이 여러 개/);
  assert.throws(()=>rows([['1','2'],['3','4']]),/이름 열을 찾지 못했습니다/);
});
test('명부 파일: 이름이 빈 줄도 알려 주고, 보호자 표시나 번호가 둘인 칸은 쓰지 않는다',()=>{
  assert.deepEqual(rows([['이름','휴대폰','반'],['','000-0000-0001','A반'],['가상둘','000-0000-0002(모)','A반'],['가상셋','000-0000-0003 000-0000-0004','A반'],['','','']]).list,
    [{name:'',tail:'0001',classroom:'A반'},{name:'가상둘',tail:'',classroom:'A반'},{name:'가상셋',tail:'',classroom:'A반'}]);
});
test('뒷자리 열이 숫자 서식이면 지워진 앞의 0을 채운다',()=>{
  assert.deepEqual(rows([['이름','뒷자리','반'],['가상하나','12','A반'],['가상둘','1234','A반'],['가상셋','','A반']]).list.map(x=>x.tail),['0012','1234','']);
  assert.deepEqual(tails([['이름','휴대폰 끝 4자리'],['가상하나','7'],['가상둘','']]),{lines:['가상하나 0007'],skipped:['가상둘'],column:'"휴대폰 끝 4자리" 열'});
});
test('반 출석부의 뒷자리 등록: 학생 본인 번호 열만 쓴다',()=>{
  assert.deepEqual(tails([['이름','학생 휴대폰'],['가상하나','000-0000-0001'],['가상둘','']]),{lines:['가상하나 0001'],skipped:['가상둘'],column:'"학생 휴대폰" 열'});
  assert.deepEqual(rows([['이름','휴대폰 뒤 4자리'],['가상하나','12']]).list[0].tail,'0012','뒤 4자리');
  assert.throws(()=>tails([['이름','보호자 연락처'],['가상하나','000-0000-9999']]),/학생 본인 전화번호 열을 찾지/);
});
test('붙여넣기: 이름 번호 반 · 표를 그대로 복사한 줄',()=>{
  assert.deepEqual(text('가상하나 000-0000-0001 A반\n가상 둘\t0002\tB반\n가상셋,0003,새벽 종합반\n가상넷\n가상다섯\tC반'),[{name:'가상하나',tail:'0001',classroom:'A반'},{name:'가상 둘',tail:'0002',classroom:'B반'},
    {name:'가상셋',tail:'0003',classroom:'새벽 종합반'},{name:'가상넷',tail:'',classroom:''},{name:'가상다섯',tail:'',classroom:'C반'}]);
});
test('붙여넣기: 띄어 쓴 번호의 조각이 이름이나 반에 남지 않는다 · 숫자로 된 반 이름은 그대로',()=>{
  const one={name:'가상하나',tail:'0001',classroom:'오전A반'};
  for(const line of ['가상하나 000 0000 0001 오전A반','가상하나\t000 0000 0001\t오전A반','가상하나 000-0000-0001 오전A반','가상하나 00000000001 오전A반'])assert.deepEqual(text(line),[one],line);
  assert.deepEqual(text('가상하나 0001 301\n가상둘 000 0000 0002 3반'),[{name:'가상하나',tail:'0001',classroom:'301'},{name:'가상둘',tail:'0002',classroom:'3반'}]);
});
test('붙여넣기: 번호 조각이나 전체 번호가 이름·반으로 새지 않는다',()=>{
  const of=(tail,more={})=>[{name:'가상하나',tail,classroom:'가상A반',...more}];
  assert.deepEqual(text('가상하나 000 1111 0005(본인) 가상A반'),of('0005'));
  for(const line of ['가상하나 000 1111 0005(모) 가상A반','가상하나 000-1111-0005(모) 가상A반','가상하나 모 000-1111-0005 가상A반','가상하나 000-1111-0005 어머니 가상A반'])
    assert.deepEqual(text(line),of('',{theirs:true}),'보호자 번호는 쓰지 않는다: '+line);
  for(const line of ['가상하나 ０００－１１１１－０００５ 가상A반','가상하나 ０００１１１１０００５ 가상A반','가상하나 000ㅡ1111ㅡ0005 가상A반','가상하나 +82 10-1111-0005 가상A반','가상하나 1111-0005 가상A반','가상하나\t000\t1111\t0005\t가상A반'])assert.deepEqual(text(line),of('0005'),line);
  const [odd]=text('가상하나 1111 0005 가상A반');assert.ok(odd.odd&&!odd.tail&&!/\d/.test(odd.classroom),'번호인지 뒷자리와 반인지 알 수 없으면 표시만 한다');
  assert.deepEqual(text('가상하나\t0001\t2027 정규반'),[{name:'가상하나',tail:'0001',classroom:'2027 정규반'}],'칸이 나뉘어 있으면 분명하다');
  assert.equal(text('가상하나 20010305 가상A반')[0].tail,'','생년월일은 번호가 아니다');
  assert.deepEqual(text('가상하나 ０００－１１１１－０００５ 1·2반\n가상둘 0002 １반').map(x=>x.classroom),['1·2반','１반'],'반 이름의 기호와 글자는 그대로 둔다');
});
test('붙여넣기: 순번·머리글이 있거나 번호가 이름보다 앞에 있는 표도 읽는다',()=>{
  const one={name:'가상하나',tail:'0001',classroom:'A반'};
  for(const line of ['1\t가상하나\t000-0000-0001\tA반','12. 가상하나 0001 A반','000-0000-0001 가상하나 A반','000 0000 0001\t가상하나\tA반','이름 전화번호 반\n가상하나 0001 A반'])assert.deepEqual(text(line),[one],line);
  assert.deepEqual(text('번호\t이름\t보호자 연락처\t학생 휴대폰\t반\n1\t가상하나\t000-0000-9999\t000-0000-0001\tA반'),[one],'머리글이 있으면 보호자 번호를 쓰지 않는다');
  assert.deepEqual(text('가상하나 새벽 종합반'),[{name:'가상하나',tail:'',classroom:'새벽 종합반'}],'번호가 없어도 반으로 끝나면 나눈다');
});
