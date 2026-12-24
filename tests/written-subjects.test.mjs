import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createAdmissionCatalog,GUIDE_SCHOOLS} from '../admission-catalog.js';
import {unitIdentity} from '../admission-identity.js';
import {reconcileSchool,schoolCutoffDistance,validateVerdict} from '../report-units.js';
import {sharedBand} from '../shared-band.js';

const slugs=[...GUIDE_SCHOOLS.values()].flatMap(c=>[c.slug,...Object.values(c.campusSlugs||{})]);
const catalog=createAdmissionCatalog(new Map(slugs.map(s=>[s,JSON.parse(readFileSync(new URL('../quotas/'+s+'-2027.json',import.meta.url)))])));
const get=(school,campus,track,name)=>catalog.exams.get(unitIdentity(school,campus,track,name));
const english={subject:'영어',value:35,low:60,high:80,reference:90};
const math={subject:'수학',value:55,low:50,high:75};
function ewha(points,band='도전',track='학사',name='환경공학과'){
 const src=[name,'자연','서울',track,band,'peak3',null,[[4],3],points];
 const school={school:'이화여자대학교',rows:[src],reasons:['기존 영어 비교']};
 reconcileSchool(school,catalog,['35','55'],{영어:90,수학:70});
 assert.deepEqual(src[8],points);
 return school.rows[0];
}
test('같은 과의 일반과 학사 모두 수학만 비교하고 공동 모집 구간은 참고로만 사용한다',()=>{
 for(const track of ['일반','학사']){
  const r=ewha([english,math],'도전',track);
  assert.equal(r.admission.eligible,true);
  assert.equal(r[4],'적정');assert.equal(r[5],null);
  assert.equal(r[15],0);assert.equal(r[7][1],2);
  assert.deepEqual(r[8],[{...math,reference:70}]);
  assert.deepEqual(validateVerdict(r,['35','55']),[]);
  assert.equal(schoolCutoffDistance([r]),0);
  if(track==='학사'){
   const data=[['ewha','','학사','자연계열',['환경공학과'],[['영어',3,2,[2024],60,80],['수학',4,2,[2024],65,85]]]];
   const c=sharedBand(r.admission,track,data);
   assert.deepEqual(c.subjects.map(x=>x[0]),['수학']);
  }
 }
});
test('단독 과목 결측과 가중합은 다른 과목으로 판정하지 않는다',()=>{
 for(const points of [[english],[{...math,subject:'영어 50% · 수학 50%'}],[]]){
   const r=ewha(points);assert(!r.admission.eligible);assert(r.admission.canApply);
   assert.equal(r[5],null);assert.equal(schoolCutoffDistance([r]),null);
 }
 for(const name of ['생명과학과','화공신소재공학과','물리학과'])assert(!ewha([english,math],'도전','일반',name).admission.eligible);
});
test('수학 경계값과 상위 3회는 같은 과목으로만 검증한다',()=>{
 for(const [low,high,grade] of [[55,72,'적정'],[40,55,'적정'],[40,54,'안정'],[63,80,'도전'],[71,80,'도전']]){
  const r=ewha([english,{...math,low,high}]);
  assert.equal(r[4],grade);assert.equal(r[5],low===63?'peak3':null);
 }
});
test('2027 모집표의 전형·캠퍼스·과목 예외가 보존된다',()=>{
 assert.equal(catalog.inventory.size,35);assert.equal(slugs.length,37);
 for(const [school,campus,track,name,expected] of [
  ['이화여자대학교','서울','일반','과학교육과 물리교육전공','수학'],
  ['이화여자대학교','서울','학사','식품영양학과','영어'],
  ['중앙대학교','서울','일반','경제학부','수학'],
  ['한양대학교','서울','일반','기계공학부','수학'],
  ['광운대학교','서울','일반','건축학과(5년제)','영어'],
  ['숙명여자대학교','서울','일반','인공지능공학부','영어'],
  ['한국공학대학교','시흥','일반','게임공학과 (영어)','영어'],
  ['한국공학대학교','시흥','일반','게임공학과 (수학)','수학'],
  ['한국공학대학교','시흥','학사','게임공학과','영어'],
  ['한성대학교','서울','일반','IT공과대학(주간)','영어·수학'],
  ['한성대학교','서울','학사','IT공과대학(주간)','영어']
 ])assert.equal(get(school,campus,track,name),expected,school+' '+name);
});
test('영어 단독일 때 낮은 수학과 기존의 도전 표시는 제외한다',()=>{
 const r=ewha([{...english,low:30}, {...math,low:65}],'도전','학사','식품영양학과');
 assert.equal(r[4],'적정');assert.equal(r[15],100);assert.equal(r[8].length,1);
 assert.equal(r[8][0].subject,'영어');assert.equal(r[5],null);
});
