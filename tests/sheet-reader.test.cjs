// 엑셀·붙여넣기 명단 읽기(academy/sheet-reader.js). 합성 명단만 사용한다.
const {test}=require('node:test'),assert=require('node:assert/strict'),{readFileSync}=require('node:fs'),vm=require('node:vm'),{join}=require('node:path');
const window={};vm.runInNewContext(readFileSync(join(__dirname,'../academy/sheet-reader.js'),'utf8'),{window,TextDecoder,Response,Blob,Error});
const plain=v=>JSON.parse(JSON.stringify(v)),rows=v=>plain(window.rosterRows(v)),text=v=>plain(window.rosterText(v)),tails=v=>plain(window.tailLines(v));

test('명부 파일: 이름·학생 휴대폰·반 열을 찾고 끝 4자리만 쓴다 · 보호자 번호는 쓰지 않는다',()=>{
  assert.deepEqual(rows([['번호','이름','반','학생 휴대폰','보호자 연락처'],['1','가상하나','A반','000-0000-0001','000-0000-9999'],['2','가상둘','B반','',''],['','','','','']]).list,
    [{name:'가상하나',tail:'0001',classroom:'A반'},{name:'가상둘',tail:'',classroom:'B반'}]);
  assert.deepEqual(rows([['이름','보호자 연락처'],['가상하나','000-0000-9999']]).list,[{name:'가상하나',tail:'',classroom:''}]);
  assert.deepEqual(rows([['12월 재원생'],['성명','수강반'],['가상하나','A반']]).list,[{name:'가상하나',tail:'',classroom:'A반'}],'제목 줄이 있어도 읽는다');
  assert.deepEqual(rows([['가상하나','00000000001'],['가상둘','00000000002']]).list.map(x=>x.tail),['0001','0002'],'머리글 없음');
});
test('명부 파일: 번호 열이 여럿이거나 이름 열이 없으면 멈춘다',()=>{
  assert.throws(()=>rows([['이름','휴대폰','연락처'],['가상하나','000-0000-0001','000-0000-0002']]),/전화번호 열이 여러 개/);
  assert.throws(()=>rows([['1','2'],['3','4']]),/이름 열을 찾지 못했습니다/);
});
test('뒷자리 열이 숫자 서식이면 지워진 앞의 0을 채운다',()=>{
  assert.deepEqual(rows([['이름','뒷자리','반'],['가상하나','12','A반'],['가상둘','1234','A반'],['가상셋','','A반']]).list.map(x=>x.tail),['0012','1234','']);
  assert.deepEqual(tails([['이름','휴대폰 끝 4자리'],['가상하나','7'],['가상둘','']]),{lines:['가상하나 0007'],skipped:['가상둘'],column:'"휴대폰 끝 4자리" 열'});
});
test('반 출석부의 뒷자리 등록: 학생 본인 번호 열만 쓴다',()=>{
  assert.deepEqual(tails([['이름','학생 휴대폰'],['가상하나','000-0000-0001'],['가상둘','']]),{lines:['가상하나 0001'],skipped:['가상둘'],column:'"학생 휴대폰" 열'});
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
  assert.deepEqual(text('가상하나 0001 2027 301'),[{name:'가상하나',tail:'0001',classroom:'2027 301'}],'네 자리는 뒷자리이므로 뒤의 숫자와 잇지 않는다');
});
test('붙여넣기: 순번·머리글이 있거나 번호가 이름보다 앞에 있는 표도 읽는다',()=>{
  const one={name:'가상하나',tail:'0001',classroom:'A반'};
  for(const line of ['1\t가상하나\t000-0000-0001\tA반','12. 가상하나 0001 A반','000-0000-0001 가상하나 A반','000 0000 0001\t가상하나\tA반','이름 전화번호 반\n가상하나 0001 A반'])assert.deepEqual(text(line),[one],line);
  assert.deepEqual(text('번호\t이름\t보호자 연락처\t학생 휴대폰\t반\n1\t가상하나\t000-0000-9999\t000-0000-0001\tA반'),[one],'머리글이 있으면 보호자 번호를 쓰지 않는다');
  assert.deepEqual(text('301호 A반'),[{name:'301호 A반',tail:'',classroom:''}]);
});
