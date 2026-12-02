// Isolated browser fixture: never reads production access files, student reports,
// passwords, or Firebase. The generated directory contains synthetic data only.
import {mkdir,cp,readFile,writeFile,readdir} from 'node:fs/promises';
import {resolve,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {randomBytes,createHmac,createCipheriv,pbkdf2Sync} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import {syntheticBank,syntheticStudent} from '../tests/fixtures/difficulty.mjs';

const source=fileURLToPath(new URL('../',import.meta.url)),destination=resolve(process.argv[2]||'/tmp/placement-synthetic-'+Date.now());
if(destination===resolve(source)||destination.startsWith(resolve(source)+'/'))throw Error('Use a new directory outside the source repository.');
await mkdir(destination,{recursive:true});
if((await readdir(destination)).length)throw Error('Preview destination must be empty.');
for(const name of ['full-2026.html','password-keyboard.js','report-view.js','report-view.css','report-radar.js','report-difficulty.js','department-search.js','report-units.js','unit-names.js','admission-identity.js','admission-catalog.js','history-evidence.js','application-ui.js','application-policy.js','quotas'])await cp(join(source,name),join(destination,name),{recursive:true});
let html=await readFile(join(destination,'full-2026.html'),'utf8');
html=html.replace('id="password"', 'id="password" value="integrity-preview-only"');
html=html.replace('<body>','<body><p class="previewBanner">합성 자료 검수용 · 실제 학생·상담 계정과 연결되지 않습니다.</p>');
await writeFile(join(destination,'full-2026.html'),html);
await writeFile(join(destination,'report-view.css'),await readFile(join(destination,'report-view.css'),'utf8')+'\n.previewBanner{padding:9px 16px;background:#eee5cf;text-align:center;font-size:12px}\n');
await writeFile(join(destination,'mobile.html'),'<!doctype html><html lang="ko"><meta name="viewport" content="width=device-width,initial-scale=1"><title>390px 검수</title><iframe title="390px 상담 화면" src="full-2026.html" style="width:390px;height:1100px;border:1px solid #888"></iframe></html>');

const password='integrity-preview-only',version=randomBytes(8).toString('hex'),master=randomBytes(32),salt=randomBytes(16);
const sign=text=>createHmac('sha256',master).update(text).digest();
function encrypt(data,key,label){const iv=randomBytes(12),cipher=createCipheriv('aes-256-gcm',key,iv);cipher.setAAD(Buffer.from(label));return Buffer.concat([iv,cipher.update(data),cipher.final(),cipher.getAuthTag()]);}
const folder=join(destination,'reports',version);await mkdir(folder,{recursive:true});
const file=async(id,key,data)=>writeFile(join(folder,id+'.bin'),encrypt(gzipSync(JSON.stringify(data)),key,id));
await writeFile(join(destination,'report-access.json'),JSON.stringify({version,iterations:600000,salt:salt.toString('base64'),slots:[encrypt(master,pbkdf2Sync(password,salt,600000,32,'sha256'),'placement-key:'+version).toString('base64')],historical:true,pastScores:true,examFit:true,examRadar:true}));

const row=(name,track='일반',campus='',value=90,low=70,high=80)=>[name,'인문',campus,track,value<low?'도전':value>high?'안정':'적정',null,null,null,[{subject:'영어',value,low,high}]];
const school=(name,rows)=>({school:name,rows,reasons:rows.map(()=> '2021~2022학년도 · 합성 합격자 8건 · 검수용')});
const registry=[['경기대학교(수원)','일반','경제학과',{영어:{n:4,q1:70,q3:80,years:{2021:2,2022:2}}}],['경기대학교(서울)','일반','경제학과',{영어:{n:5,q1:60,q3:70,years:{2022:5}}}]];
await file(sign('historical:path').toString('hex'),sign('historical:key'),{registry,links:[['경기대학교','수원','일반','경제학과',{영어:['유사 전공 추정',[0,1],60,80]}]]});
const supplements={'exam-fit':{},'past-scores':{},'exam-radar':{}};
const profileKeys=['국민대학교','경기대학교(수원)','가천대학교','한양대학교(서울)','한양대학교(ERICA)'];
const profileFields=Object.fromEntries(['전체','인문','자연'].map(field=>[field,Object.fromEntries(profileKeys.map(key=>[key,{papers:3,years:[2024,2025,2026],axes:[25,35,45,30,20,40]}]))]));
await file(sign('radar-profiles:path').toString('hex'),sign('radar-profiles:key'),{labels:['어휘력','문법·어법','독해','논리·추론','깊은 추론','고난도 어휘'],fields:profileFields,difficulty:syntheticBank()});
for(const [name,score] of [['검수서하',90],['검수민준',65]]){
  const id=randomBytes(32).toString('hex'),key=randomBytes(32),studentId=randomBytes(32).toString('hex');
  const report={name,branch:'에듀윌 편입 부평학원 · 합성 검수',asof:'2026-12-01',metrics:[score.toFixed(1),'80.0'],history:[['2026.11.01','합성 모의고사','영어','80',score.toFixed(1),'100명','반영']],archiveBands:{영어:[score>80?2:0,score>70?2:1,score>80?2:1]},schools:[
    school('국민대학교',[row('경영학부 경영학전공','일반','',score),row('파이낸스회계학부/파이낸스보험경영학전공','일반','',score),row('교육학과','학사','',score),row('국제통상금융학과','일반','',score,85,95),row('가상미확인학과','일반','',score)]),
    school('경기대학교',[row('경제학과','일반','',score),row('전자물리학과','학사','수원',score),row('생명과학과','학사','수원',score)]),
    school('가천대학교',[row('간호학과','일반','메디컬',score)]),
    school('한양대학교',[row('경영학부','일반','서울',score),row('경영학부','일반','ERICA',score)])]};
  await file(id,key,report);
  await file(sign('path:'+name).toString('hex'),sign('name-key:'+name),[{id,key:key.toString('base64'),studentId,branch:report.branch,tail:'0000'}]);
  supplements['past-scores'][id]=encrypt(Buffer.from(JSON.stringify([[2026,'국민대학교','영어',70,100]])),key,'past-scores:'+id).toString('base64');
  supplements['exam-fit'][id]=encrypt(Buffer.from(JSON.stringify({attempts:4,fields:{전체:['국민대학교'],인문:['국민대학교'],자연:[]}})),key,'exam-fit:'+id).toString('base64');
  const radar={attempts:4,questions:120,axes:score>80?[[20,85],[25,80],[30,90],[20,85],[15,80],[10,90]]:[[20,60],[15,0],[30,65],[9,80],[20,50],[26,60]],focus:{인문:{국민대학교:0}},fitFields:{전체:profileKeys,인문:profileKeys,자연:[]}};
  radar.difficulty=syntheticStudent(score>80);
  supplements['exam-radar'][id]=encrypt(Buffer.from(JSON.stringify(radar)),key,'exam-radar:'+id).toString('base64');
}
for(const [name,data] of Object.entries(supplements))await writeFile(join(folder,name+'.json'),JSON.stringify(data));
await writeFile(join(destination,'application-store.js'),`
const key=r=>[r.school,r.campus,r.department,r.field,r.track].join('|');
const listeners=new Map(),rows=new Map();
export const account=async()=>({email:'preview@example.invalid'});
export const authorized=async()=>true;
export const login=account;
export const logout=async()=>{};
export function subscribe(student,next){
  if(!rows.has(student))rows.set(student,new Set(['국민대학교||파이낸스회계학부/파이낸스보험경영학전공|인문|일반']));
  listeners.set(student,next);next(new Set(rows.get(student)));return ()=>listeners.delete(student);
}
export async function save(student,row,confirmed){
  const set=rows.get(student)||new Set();if(confirmed)set.add(key(row));else set.delete(key(row));rows.set(student,set);listeners.get(student)?.(new Set(set));
}
`);
console.log(JSON.stringify({directory:destination,password,students:['검수서하','검수민준'],portExample:'python -m http.server 8765 --directory '+destination},null,2));
