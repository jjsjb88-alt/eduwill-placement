import {test} from 'node:test';
import assert from 'node:assert/strict';
import {sharedBand,showSharedBand} from '../shared-band.js';

const state={status:'offered',guideSlug:'hufs',currentCampus:'글로벌',
  entries:[{unit:'철학과',pool:'글로벌 인문계열 공동 18명',limit:'학과 최대 1명'}]};
const subjects=[['영어',12,4,[2020,2022],60,80],['수학',6,2,[2022],40,55]];
const bands=[['hufs','글로벌','학사','글로벌 인문계열',['철학과','사학과'],subjects]];
const display=(model,metrics,englishOnly=false)=>{
  const el=(tag,text='')=>({text,append(...els){this.text+=els.map(x=>x.text).join(' ');}});
  return showSharedBand(el,model,metrics,englishOnly).text;
};

test('같은 공동선발 범위에서만 구간을 공유한다',()=>{
  const result=sharedBand(state,'학사',bands);
  assert.equal(result.subjects,subjects);
  assert.match(result.quota,/공동 18명 · 학과 최대 1명/);
  assert.equal(sharedBand({...state,entries:[{...state.entries[0],unit:'사학과'}]},'학사',bands).subjects,subjects);
  assert.equal(sharedBand(state,'일반',bands).subjects,undefined);
  for(const change of [{guideSlug:'skku'},{currentCampus:'서울'},{entries:[{...state.entries[0],unit:'다른학과'}]},
                        {entries:[{...state.entries[0],pool:'글로벌 자연계열 공동 16명'}]}])
    assert.equal(sharedBand({...state,...change},'학사',bands).subjects,undefined);
  for(const change of [{status:'not_offered'},{entries:[]},{entries:[{individual:true}]},{entries:[...state.entries,...state.entries]}])
    assert.equal(sharedBand({...state,...change},'학사',bands),null);
});

import {readFileSync,readdirSync} from 'node:fs';
import {createAdmissionCatalog} from '../admission-catalog.js';
import {selectionScope} from '../selection-scope.js';

test('2027 선발 범위는 연도·전형별 원표와 개별 학과 조회에서 일치한다',()=>{
  const path=new URL('../quotas/',import.meta.url);
  const guides=new Map(readdirSync(path).filter(file=>file.endsWith('-2027.json')).map(file=>
    [file.slice(0,-10),JSON.parse(readFileSync(new URL(file,path),'utf8'))]));
  const catalog=createAdmissionCatalog(guides);
  const schools={college:new Set(),faculty:new Set()},pools=new Map();
  for(const [school,{units}] of catalog.inventory)for(const {slug,name,campus,track,entries} of units){
    const state={status:'offered',guideSlug:slug,currentCampus:campus,entries};
    const info=selectionScope(state,track);
    if(!info)continue;
    schools[info.scope].add(school);
    const current=catalog.resolve(school,name,track,campus);
    assert.equal(selectionScope({...state,...current},track)?.key,info.key,name);
    if(pools.has(info.key))assert.equal(pools.get(info.key),info.seats,info.key);
    pools.set(info.key,info.seats);
  }
  assert.equal(schools.college.size,10);
  assert.equal(schools.faculty.size,8);
  assert.deepEqual([...schools.faculty].filter(s=>schools.college.has(s)),['세종대학교']);
  assert.equal(pools.size,113);
});

test('학부 공동 상한이 바깥 단과대학의 정원과 비교 구간을 덮지 않는다',()=>{
  const kw={status:'offered',guideSlug:'kw',currentCampus:'서울',entries:[
    {pool:'정책법학대학 공동 3명',group:'법학부',unit:'법학부 일반법학전공',limit:'법학부 공동 최대 2명'}]};
  const pool=[['kw','','학사','정책법학대학',['법학부 일반법학전공'],subjects]];
  const result=sharedBand(kw,'학사',pool);
  assert.equal(result.subjects,subjects);
  assert.equal(result.quota,'정책법학대학 공동 3명 · 법학부 공동 최대 2명');
  assert.equal(sharedBand(kw,'일반',pool).subjects,undefined);
  assert.equal(selectionScope({...kw,entries:[{individual:true}]},'일반'),null);
});

test('표본 부족, 로딩 오류, 학과별 상한을 구분한다',()=>{
  assert.match(display(sharedBand(state,'학사',[])),/구간은 확인되지/);
  assert.match(display(sharedBand(state,'학사',null)),/불러오지/);
  const college={...state,entries:[{unit:'문학과',group:'문과대학'}]};
  assert.equal(sharedBand(college,'학사',[]).group,'문과대학');
});

test('구간 경계와 결측, 영어 단독 및 비연속 연도 표시',()=>{
  const model=sharedBand(state,'학사',bands);
  const text=display(model,['60.0',55]);
  assert.equal(text.match(/구간 안/g).length,2);
  assert.match(text,/2020·2022학년도/);
  assert.match(text,/소표본/);
  assert.match(display(model,[59.9,55.1]),/하한 미만.*상한 초과/);
  assert.doesNotMatch(display(model,[0,55],true),/수학/);
  assert.equal(display(model,[null,'—']).match(/학생 백분위 없음/g).length,2);
});
