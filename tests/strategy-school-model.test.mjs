import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {loadAdmissionCatalog,GUIDE_SCHOOLS} from '../admission-catalog.js';
import {prepareReport} from '../report-units.js';
import {compareSchools} from '../strategy-school-model.js';

const catalog=await loadAdmissionCatalog([],{includeAll:true,fetchGuide:slug=>
  JSON.parse(fs.readFileSync(new URL('../quotas/'+slug+'-2027.json',import.meta.url),'utf8'))
});
const empty=()=>({name:'가상 검수',metrics:['78.0','—'],schools:[{school:'한성대학교',rows:[]}]});

test('school comparison keeps the entire catalog, including an unpublished school',()=>{
  const result=compareSchools(prepareReport(empty(),catalog),catalog,'일반');
  assert.equal(result.length,GUIDE_SCHOOLS.size+1);
  const schools=new Map(result.map(s=>[s.school,s]));
  assert.deepEqual(schools.get('한성대학교').current,[null,null]);
  assert.equal(schools.get('한성대학교').status,'2027 모집 확인 대기');
  assert.equal(schools.get('서강대학교').status,'성적 비교 보류');
  assert.deepEqual(schools.get('서강대학교').current,[107,31]);
  assert.deepEqual(schools.get('한국외국어대학교').current,[395,65]);
  assert.deepEqual(schools.get('단국대학교').current,[740,81]);
  assert.deepEqual(schools.get('단국대학교').before,[830,91]);
  assert.deepEqual(schools.get('연세대학교').current,[338,'70명 이내']);
  assert.deepEqual(schools.get('이화여자대학교').current,[199,63]);
  assert.deepEqual(schools.get('숙명여자대학교').dates,['12/3 17:00']);
  assert.deepEqual(schools.get('단국대학교').exams.map(x=>x[0]),['12/27']);
  assert.deepEqual(schools.get('서울과학기술대학교').exams,[]);
  assert.deepEqual(schools.get('세종대학교').exams.map(x=>x[0]),['1/2']);
});

test('published arts classification keeps an old humanities row out of the comparison',()=>{
  const fake={...empty(),schools:[{school:'경기대학교',rows:[
    ['서예전공','인문','수원','일반','안정',null,null,null,[{subject:'영어',value:85,low:45,high:70}]],
  ]}]};
  const school=compareSchools(prepareReport(fake,catalog),catalog,'일반').find(s=>s.school==='경기대학교');
  assert.ok(!school.units.some(u=>u.major==='서예전공'));
});

test('campus and track with unresolved or provisional scores are preserved but never rank',()=>{
  const make=(campus,track,eligible,status)=>Object.assign(['경영학부','인문',campus,track,'안정',null,null,null,[{subject:'영어',value:85,low:60}]],{
    admission:{id:'fixture',eligible,status,entries:[{seats:12}],issues:[],provisional:status==='unverified'}
  });
  const rows=[make('ERICA','일반',true,'unverified'),make('서울','일반',false,'offered'),make('서울','학사',true,'offered')];
  const raw={schools:[{school:'한양대학교',rows}]};
  const pick=(track)=>compareSchools(raw,catalog,track).find(s=>s.school==='한양대학교');
  const general=pick('일반');
  assert.equal(general.lead,null);
  assert.equal(general.units.length,2);
  assert.equal(general.units.find(u=>u.campus==='ERICA').seats,null);
  assert.equal(pick('학사').lead.campus,'서울');
  assert.equal(pick('학사').lead.score,25);
});

