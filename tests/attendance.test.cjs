// 출석률·월별 출석표 계산(academy/attendance.js). 합성 기록만 사용한다.
const {test}=require('node:test'),assert=require('node:assert/strict');
const A=require('../academy/attendance.js');
const rec=(date,state,reason,more={})=>({date,lesson:'가상A반',branch:'부평',state,...(reason?{reason}:{}),...more});
const person=(id,name,attendance,more={})=>({id,name,branch:'부평',classroom:'가상A반',status:'등록',attendance,...more});

test('출석률은 사유 있는 결석을 빼고, 통보만 한 결석은 결석으로 센다',()=>{
  const s=A.stats([rec('2026-12-01','출석'),rec('2026-12-02','지각'),rec('2026-12-03','결석'),rec('2026-12-04','결석','통보'),
    rec('2026-12-07','결석','병결'),rec('2026-12-08','결석','입시'),rec('2026-12-09','보강')]);
  assert.deepEqual(s,{present:1,late:1,makeup:1,absent:2,excused:2,days:7,rate:60});
  assert.equal(A.stats([]).rate,null);
  assert.equal(A.stats([rec('2026-12-07','결석','공결')]).rate,null);
  assert.equal(A.stats([rec('2026-12-01','출석'),rec('2026-12-02','출석'),rec('2026-12-03','결석')]).rate,66.7);
});
test('직원이 미확인으로 지운 출결(state가 빈 기록)은 없는 것과 같다',()=>{
  const cleared={date:'2026-12-04',lesson:'가상A반',branch:'부평',state:''},p=person('S1','가상하나',[rec('2026-12-01','출석'),cleared]);
  assert.deepEqual(A.stats(p.attendance),{present:1,late:0,makeup:0,absent:0,excused:0,days:1,rate:100});
  assert.equal(A.text(cleared),'');assert.equal(A.kind(cleared),'none');
  assert.deepEqual(A.month([p],{branch:'부평',classroom:'가상A반',ym:'2026-12'}).days,['2026-12-01']);
});
test('월별 출석표: 출결이 있는 날만, 반·분원·달이 같은 기록만',()=>{
  const sheet=A.month([
    person('S1','가상하나',[rec('2026-12-02','출석'),rec('2026-12-01','결석','병결'),rec('2026-11-30','출석'),{...rec('2026-12-03','출석'),lesson:'다른반'}]),
    person('S2','가상둘',[rec('2026-12-02','결석')]),
    person('S3','가상셋',[]),
    person('S4','가상넷',[rec('2026-12-01','출석')],{classroom:'가상B반'}),          // 반을 옮긴 학생
    person('S5','가상다섯',[rec('2026-12-01','출석')],{status:'퇴원'}),
    person('S6','가상여섯',[],{classroom:'가상B반'}),
    person('S7','가상일곱',[rec('2026-12-05','출석')],{branch:'강남'})
  ],{branch:'부평',classroom:'가상A반',ym:'2026-12'});
  assert.deepEqual(sheet.days,['2026-12-01','2026-12-02']);
  assert.deepEqual(sheet.rows.map(r=>[r.name,r.left]),[['가상둘',false],['가상셋',false],['가상하나',false],['가상넷',true],['가상다섯',true]]);
  const one=sheet.rows.find(r=>r.id==='S1');
  assert.equal(A.short(one.cells['2026-12-01']),'병');assert.equal(A.text(one.cells['2026-12-01']),'병결');assert.equal(one.stats.rate,100);
});
test('엑셀 저장용 CSV: 한글이 깨지지 않는 표시, 따옴표와 수식 처리',()=>{
  const csv=A.csv(A.month([person('S1','=가상"하나',[rec('2026-12-01','지각')])],{branch:'부평',classroom:'가상A반',ym:'2026-12'}));
  assert.ok(csv.startsWith('\ufeff"이름","학생번호","2026-12-01","출석"'));
  assert.ok(csv.includes('"\'=가상""하나","S1","지각","0","1"'));
  assert.ok(csv.trimEnd().endsWith('"100"'));
});
