import {pastSelection} from './quotas/selection.js?v=20261217-pools';
import {schoolIdentity,unitIdentity} from './admission-identity.js?v=20261208-department-links';
import {schoolBaselines,schoolBaselineSource} from './strategy-school-baselines.js?v=20261210-hs-smu';
import {unitBaselines} from './strategy-unit-baselines.js?v=20261209-all';

export const rates2026 = 'https://jjsjb88-alt.github.io/transfer-rates-dashboard/';
const hanseongPlan = 'https://enter.hansung.ac.kr/api/file/get?ignoreDestFilename=1&path=board%2F3769200a-9e1c-4e67-9404-9faefad18b33.pdf';
const scopeLabels = {
  '상명대학교':'서울·천안 합계',
  '한양대학교':'서울 · ERICA 2027 별도 확인',
  '동국대학교':'서울 · WISE 2027 별도 확인',
  '단국대학교':'죽전·천안 합계',
  '명지대학교':'서울·용인 합계',
  '경희대학교':'서울·국제 합계',
  '경기대학교':'서울·수원 합계',
  '고려대학교':'서울',
  '연세대학교':'서울',
  '중앙대학교':'서울·다빈치 합계',
  '성균관대학교':'서울·수원 합계',
  '한국외국어대학교':'서울·글로벌 합계',
  '건국대학교':'서울',
  '홍익대학교':'서울·세종 합계',
  '가천대학교':'글로벌·메디컬 합계',
};
const fallbackDeadlines={'가천대학교':'12/4 18:00','한국항공대학교':'12/4 18:00'};
const fallbackExams={
  '가천대학교':[['12/28','필기고사','2026. 12. 28. · 개인별 입실·시간은 고사장 공지']],
  '한국항공대학교':[['12/12','영어 필기','2026. 12. 12. · 15:00~16:00 · 14:30 입실']],
};
const trackHeaders = [
  ['일반','일반 정원','일반(정원 내)'],
  ['학사','학사 정원','학사 계열 정원','학사 대학별 규모','학사 최대'],
];

function countQuota(guide, track) {
  const position = trackHeaders[track].map(h=>guide.headers.indexOf(h)).find(i=>i>=0);
  if(position==null)return null;
  const amount=guide.totals?.[position];
  if(Number.isInteger(amount))return amount;
  if(/^\d+\s+\(계열 합계\)$/u.test(amount))return Number.parseInt(amount,10);
  return typeof amount==='string'&&/\d+명 이내/u.test(amount)?amount:null;
}
function sumQuota(guides,track) {
  if (!guides.length) return null;
  const counts = guides.map(guide=>countQuota(guide,track));
  if (counts.length===1) return counts[0];
  if (counts.some(n=>!Number.isInteger(n))) return null;
  return counts.reduce((a,b)=>a+b,0);
}
function applicationEnd(guide) {
  const text=guide.schedule?.find(n=>n[0].startsWith('원서접수'))?.[1]??'';
  const parsed=text.match(/~\s*(?:2026\.\s*)?(\d{1,2})\.\s*(\d{1,2})\.?(?:\([월화수목금토일]\))?\s+(\d\d:\d\d)/u);
  return parsed ? parsed[1]+'/'+parsed[2]+' '+parsed[3]:null;
}
function humanitiesExams(guide,school,track) {
  return (guide.schedule??[]).flatMap(([title,info])=>{
    if(!/필답|필기|수강능력시험|영어고사|영어·수학고사/u.test(title)||
      /공지|안내|고사장|발표|서류|대상자|의약학|창의소프트학부|약학부|신학과/u.test(title))return [];
    if(/학사/u.test(title)&&!(/유형1|정원 외/u.test(title))&&track==='일반')return [];
    if(/자연|수학·물리/u.test(title)&&!/인문/u.test(title))return [];
    if(school==='경희대학교'&&/오후/u.test(title))return [];
    if(school==='숙명여자대학교'&&((track==='학사')!==title.includes('학사')))return [];
    const date=info.match(/^202[67]\.\s*(\d{1,2})\.\s*(\d{1,2})/u);
    return date?[[date[1]+'/'+date[2],title,info]]:[];
  });
}
const knownBands=new Set(['안정','적정','도전']);
const focusKey=(school,campus,track,major)=>JSON.stringify([school,campus,track,major]);
const shortName = school => school==='한국외국어대학교'?'한국외대':school.replace('대학교','대');

function toCandidate(row,school,focus,officialFields,history) {
  const state=row.admission;
  if(!state||(officialFields.get(state.id)||row[1])!=='인문') return null;
  const confirmed=state.status==='offered';
  if(!confirmed && !state.provisional) return null;
  const [entry={}]=state.entries;
  const point=row[8]?.length===1&&row[8][0].subject==='영어'?row[8][0]:null;
  const score=confirmed&&state.eligible&&knownBands.has(row[4])&&
    Number.isFinite(point?.value)&&Number.isFinite(point?.low)?Math.round((point.value-point.low)*10)/10:null;
  const known=focus.get(focusKey(shortName(school),row[2],row[3],row[0]));
  const previous=unitBaselines[state.id];
  const seats=confirmed?(entry.limit?entry.seats:known?.seats??entry.seats??null):null;
  const max=confirmed&&(known?.kind==='최대 모집인원'||/최대/u.test(entry.label||''));
  const group=confirmed?entry.group||null:null;
  const prior=pastSelection(history,school,row[2],row[3],entry.unit||row[0])[1];
  const before=group||max||/공동|최대|미확인/.test(prior)?null:known?.delta!=null?known.prior:previous?.[0]??null;
  const note=known?.confirms||entry.scoreNote||state.issues.find(issue=>issue.code!=='guide-only')?.text;
  return {major:row[0],campus:row[2]||'캠퍼스 확인',score,grade:score==null?null:row[4],seats,
    kind:max?'최대 모집인원':known?.kind,limit:entry.limit,pool:entry.pool,selection:entry.selection,group,confirmed,note,
    before,change:Number.isInteger(before)&&Number.isInteger(seats)?seats-before:null,
    rate:group||max?null:known?.priorRatio??previous?.[1]??null,source:known?.priorUrl??rates2026};
}

export function compareSchools(report,catalog,track,focusRows=[]) {
  const focus=new Map(focusRows.map(row=>[focusKey(row.school,row.campus,row.track,row.major),row]));
  const bySchool=new Map();
  for (const item of report.schools) {
    const {school}=schoolIdentity(item.school);
    if(!bySchool.has(school))bySchool.set(school,[]);
    bySchool.get(school).push(...item.rows);
  }
  for(const school of catalog.inventory.keys())if(!bySchool.has(school))bySchool.set(school,[]);
  return [...bySchool].map(([school,rows])=>{
    const guides=catalog.publishedGuides(school);
    const current=[sumQuota(guides,0),sumQuota(guides,1)];
    const [general=null,bachelor=null,source=schoolBaselineSource]=schoolBaselines[school]??[];
    const before=[general,bachelor];
    const dates=[...new Set(guides.map(applicationEnd).filter(Boolean))];
    if(!dates.length&&fallbackDeadlines[school])dates.push(fallbackDeadlines[school]);
    const exams=guides.flatMap(guide=>humanitiesExams(guide,school,track));
    if(!exams.length&&fallbackExams[school])exams.push(...fallbackExams[school]);
    const officialFields=new Map((catalog.inventory.get(school)?.units??[]).map(u=>[
      // Use the guide's field when a historical row carries a different field.
      unitIdentity(school,u.campus,u.track,u.name),u.field
    ]));
    const seen=new Set();
    const units=rows.filter(r=>r[3]===track).flatMap(row=>{
      const item=toCandidate(row,school,focus,officialFields,catalog.history);
      if(!item)return [];
      const id=JSON.stringify([item.major,item.campus]);
      if(seen.has(id))return [];
      seen.add(id);
      return [item];
    }).sort((a,b)=>Number(b.confirmed)-Number(a.confirmed)||(b.score??-Infinity)-(a.score??-Infinity)||a.major.localeCompare(b.major,'ko'));
    const scored=units.filter(r=>r.score!=null);
    const status=scored.length?'성적 비교 가능':guides.length?'성적 비교 보류':'2027 모집 확인 대기';
    return {school,scope:scopeLabels[school],before,current,source,dates,exams,units,scored,lead:scored[0]??null,status,
      guideNotes:guides.map(guide=>guide.notes).filter(Boolean),
      guide:guides.length?'./quotas/?school='+encodeURIComponent(school):school==='한성대학교'?hanseongPlan:null,
      selection:school.includes('여자대학교')?'여대 지원 자격 확인':
        school==='서울시립대학교'?'공인영어·1단계 통과 확인':
          school==='상명대학교'?'서울은 공인영어 중심, 천안은 전적대 성적 중심. 두 캠퍼스 복수지원 불가.':
          school==='서울과학기술대학교'?'희망 학과의 필기 과목·전형방법 확인':
            school==='고려대학교'||school==='연세대학교'?'모집단위별 전형방법으로 별도 검토':null};
  });
}

