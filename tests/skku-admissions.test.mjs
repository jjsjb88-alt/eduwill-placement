import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
import {createAdmissionCatalog} from '../admission-catalog.js';

const guide=JSON.parse(readFileSync(new URL('../quotas/skku-2027.json',import.meta.url)));
const catalog=createAdmissionCatalog({skku:guide});
const school='성균관대학교';

test('성균관대 유형1·유형2 일반 정원과 학사 공동 정원이 공식 합계와 일치한다',()=>{
  const sum=label=>{
    const column=guide.headers.indexOf(label)+1;
    return guide.rows.reduce((total,row)=>total+(row[column]||0),0);
  };
  assert.deepEqual(['일반','유형1 일반','유형2 일반','학사'].map(sum),[148,48,100,75]);
  assert.equal(catalog.resolve(school,'경영학과','일반','인문사회과학').entries[0].seats,13);
  const english=catalog.resolve(school,'영어영문학과','일반','인문사회과학').entries[0];
  assert.equal(english.seats,2);
  assert.match(english.scoreNote,/모의고사 기반 배치 판정을 보류/);
  assert.equal(catalog.resolve(school,'컴퓨터교육과','학사','인문사회과학').entries[0].seats,7);
  assert.equal(catalog.resolve(school,'건축학과(5년제)','학사','자연과학').status,'not_offered');
});

test('성균관대 학사 공동 정원은 소속 학과와 단과대학에서 같은 그룹을 참조한다',()=>{
  const names=['영어영문학과','철학과','문과대학'];
  assert.deepEqual(names.map(name=>{
    const entry=catalog.resolve(school,name,'학사','인문사회과학').entries[0];
    return [entry.group,entry.seats];
  }),Array(3).fill(['문과대학',10]));
  assert.equal(catalog.resolve(school,'기계공학부','학사','자연과학').entries[0].group,'공과대학');
  assert.equal(catalog.resolve(school,'기계공학부','학사','인문사회과학').status,'unknown');
});
