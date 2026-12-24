import test from 'node:test';
import assert from 'node:assert/strict';
import {challengeSignals} from '../challenge-signals.js';

function challenge(exam='영어',share=null){
  const row=[];
  row.admission={eligible:true,exam};
  row[4]='도전';
  row[15]=share;
  row[8]=(share===40?['영어 40% · 수학 60%']:exam.split('·')).map(subject=>({subject,low:70,value:65}));
  return row;
}
const months=values=>values.map((value,i)=>({month:'260'+(i+1),value,exams:[['260'+(i+1)+'20','전국',value]]}));
const data=(e=[54,62,75],m=[58,56,54])=>({basis:{영어:months(e),수학:months(m)},subjectPeaks:{영어:70,수학:65}});

test('applies only to eligible challenges with comparable data, without editing the verdict',()=>{
  const row=challenge(),raw=data(),copy=structuredClone(row);
  assert.deepEqual(challengeSignals(row,raw).labels,['고점 가능성','최근 상승세']);
  assert.deepEqual(row,copy);
  for(const grade of ['적정','안정','미산출']){
    row[4]=grade;assert.equal(challengeSignals(row,raw),null);
  }
  row[4]='도전';row.admission.eligible=false;assert.equal(challengeSignals(row,raw),null);
  row.admission.eligible=true;row[8]=[];assert.equal(challengeSignals(row,raw),null);
});
test('counts distinct response months, inclusive at lower bound, with overlapping signals',()=>{
  const raw=data(),m=raw.basis.영어;
  m[2].exams.push(['260327','배치',90]);
  assert.equal(challengeSignals(challenge(),raw).hits,1);
  m[0].exams.push(['260127','배치',70]);
  m.reverse();
  assert.deepEqual(challengeSignals(challenge(),raw).labels,['도전 추천','고점 가능성','최근 상승세']);
});
test('isolates math and English, and uses upward challenge only when evidence is sufficient',()=>{
  const raw=data(),row=challenge('수학',0);
  assert.deepEqual(challengeSignals(row,raw).labels,['상향 도전']);
  raw.basis.수학=months([51,53,55]);
  assert.deepEqual(challengeSignals(row,raw).labels,['최근 상승세']);
  raw.basis.수학=months([51,51,55]);
  raw.subjectPeaks.수학=null;
  assert.deepEqual(challengeSignals(row,raw).labels,[]);
  raw.subjectPeaks.수학=65;raw.basis.수학.pop();
  assert.deepEqual(challengeSignals(row,raw).labels,[]);
  row[8][0].subject='영어';assert.equal(challengeSignals(row,raw),null);
});
test('paired exams must meet both subject thresholds on the same sitting',()=>{
  const raw=data([71,72,50],[50,75,75]),row=challenge('영어·수학');
  let result=challengeSignals(row,raw);
  assert.equal(result.hits,1);assert.deepEqual(result.labels,['상향 도전']);
  raw.basis.수학[0].exams[0][2]=71;
  assert.deepEqual(challengeSignals(row,raw).labels,['도전 추천']);
  raw.basis.수학[0].exams[0][1]='배치';
  assert.equal(challengeSignals(row,raw).hits,1);
  raw.basis.수학[1].exams[0][0]='260221';
  assert.equal(challengeSignals(row,raw).hits,0);
  row[8].pop();assert.equal(challengeSignals(row,raw),null);
});
test('weighted courses use their published reference and ratios, with no single-subject substitution',()=>{
  const raw=data([100,100,50],[50,50,60]),row=challenge('영어·수학',40);
  row[8][0].reference=69.99;
  assert.deepEqual(challengeSignals(row,raw).labels,['도전 추천']);
  row[8][0].reference=70;
  assert.deepEqual(challengeSignals(row,raw).labels,['도전 추천','고점 가능성']);
  raw.basis.수학=[];row[8][0].reference=null;
  assert.deepEqual(challengeSignals(row,raw).labels,[]);
});
test('missing peaks, missing months and duplicate dates do not create negative evidence',()=>{
  const raw=data([68,65,60]);
  raw.subjectPeaks.영어=null;
  assert.deepEqual(challengeSignals(challenge(),raw).labels,[]);
  raw.basis.영어=[];raw.subjectPeaks.영어=60;
  assert.deepEqual(challengeSignals(challenge(),raw).labels,[]);
  const same=months([71])[0];raw.basis.영어=[same,same,same];
  assert.equal(challengeSignals(challenge(),raw).hits,1);
});
