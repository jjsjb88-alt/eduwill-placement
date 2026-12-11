import assert from 'node:assert/strict';
import test from 'node:test';
import {matchedFloors,yearPattern} from '../floor-history.js';
const history=[
  ['경기대학교(수원)','일반','경영학과','영어'],
  ['경기대학교(서울)','일반','경영학과','영어'],
  ['경기대학교(수원)','학사','경영학과','영어'],
  ['가천대학교','일반','영미어문학과','영어']
];
test('같은 명칭의 다른 전형과 캠퍼스는 예비번호를 공유하지 않는다',()=>{
  assert.deepEqual(matchedFloors(history,'경기대학교',['경영학과','인문','수원','일반']),[history[0]]);
  assert.deepEqual(matchedFloors(history,'경기대학교',['경영학과','인문','','일반']),[]);
  assert.deepEqual(matchedFloors(history,'경기대학교',['경영학과','인문','서울','학사']),[]);
});
test('현재 모집단위에 연결된 원장 학과명만 참고한다',()=>{
  const d=Object.assign(['영어영문학과','인문','글로벌','일반'],{admission:{currentCampus:'글로벌',
    sources:[{school:'가천대학교',track:'일반',department:'영미어문학과',campus:'글로벌'}]}});
  assert.deepEqual(matchedFloors(history,'가천대학교',d),[history[3]]);
  d.admission.sources[0].campus='메디컬';
  assert.deepEqual(matchedFloors(history,'가천대학교',d),[]);
});
test('하단과 중앙값 동반 하락이 과반이면서 두 해 이상이어야 반복으로 표시한다',()=>{
  for(const [hits,years,pattern] of [[0,0,'비교 보류'],[1,1,'일부 연도'],[2,4,'일부 연도'],[2,3,'반복 낮음'],[0,3,'해당 없음']]){
    assert.equal(yearPattern([65,hits,years]),pattern);
  }
});
