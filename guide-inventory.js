import {normalizeCampus} from './admission-identity.js?v=20261204-cau-tuk-dgu';

import {selection2027} from './quotas/selection.js?v=20261217-pools';

const metadata=new Set(['계열','계열·학부','전형 계열','캠퍼스','교정','대학','단과대학','주요 선발 유형','일반 우선선발','학사 우선선발','학사 대학별 규모','학사 계열 정원','일반선발 고사','대학·학부']);
const tracks=['일반','학사'];
const nonNumericSeats=/^(?:약간명?|제한없음|별도선발)$/u;
const gachonHumanities=new Set('경영학과 회계세무학과 관광경영학과 의료산업경영학과 미디어커뮤니케이션학과 경제학과 사회복지학과 유아교육학과 심리학과 패션산업학과 한국어문학과 영미어문학과 법학과 경찰행정학과 행정학과'.split(' '));
const yonseiNatural=new Set('이과대학 공과대학 생명시스템대학 인공지능융합대학 의과대학 간호대학 약학대학'.split(' '));

function admissionField(slug,name,field,college){
  if(field?.startsWith('인문'))return '인문';
  if(field?.startsWith('자연')||['의학','약학','의·약학','간호'].includes(field))return '자연';
  if(slug==='cuk')return ['신학과','특수교육과','국제경영학과','세무회계금융학과'].includes(name)?'인문':'자연';
  if(slug==='ewha'&&field==='-'){
    if(college==='사범대학')return /^(과학교육과|수학교육과)/u.test(name)?'자연':'인문';
    if(['약학대학','공과대학','인공지능대학'].includes(college))return '자연';
  }
  if(field&&field!=='-')return field;
  if(slug==='gachon')return gachonHumanities.has(name)?'인문':['시각디자인전공','운동재활학과'].includes(name)?'예체능':'자연';
  if(slug==='yonsei'){
    if(college==='음악대학')return '예체능';
    return yonseiNatural.has(college)||['식품영양학과','실내건축학과'].includes(name)?'자연':'인문';
  }
  if(slug==='kau')return name==='항공·경영대학'?'인문':name==='자유전공학부(이학/사회적성)'?'이학·사회':'자연';
  return '';
}

export function examRouteEntry(entry,route){
  const {routes,scoreNote,...base}=entry;
  return {...base,unit:entry.unit+' ('+route.label+')',label:route.label,seats:route.seats,
    naturalEnglish:entry.field==='자연'&&route.label==='영어',
    ...(route.label==='포트폴리오'&&{scoreNote})};
}

export function guideInventory(guide,slug,config,isNaturalEnglish){
  const cols=guide.headers.map((label,i)=>({i:i+1,label}));
  const campusCol=cols.find(c=>['교정','캠퍼스'].includes(c.label))?.i;
  const fieldCol=cols.find(c=>['계열','계열·학부','전형 계열'].includes(c.label))?.i;
  const collegeCol=cols.find(c=>['대학','단과대학'].includes(c.label))?.i;
  const ordinary=tracks.map(track=>cols.filter(c=>c.label===track||[track+'(정원 내)',track+' 정원',track+' 최대'].includes(c.label)));
  const standardCols=new Set(ordinary.flatMap(cs=>cs.map(c=>c.i)));
  const special=cols.filter(c=>!standardCols.has(c.i)&&!metadata.has(c.label)&&!(['dku-che','tuk'].includes(slug)&&/^(일반|학사)·/u.test(c.label))
    &&!(slug==='skku'&&['유형1 일반','유형2 일반'].includes(c.label)));
  const units=[];
  for(const [i,row] of guide.rows.entries()){
    const raw=row[0],name=raw.replace(/[*★Ⓜ❖]+$/u,'');
    const campus=normalizeCampus(guide.campus||row[campusCol]||(slug==='gachon'?(raw.includes('Ⓜ')?'메디컬':'글로벌'):config.campuses[0]));
    const field=admissionField(slug,name,row[fieldCol],row[collegeCol]);
    const base={name,campus,field,slug};
    const common={unit:name,campus,status:'offered',match:'exact',naturalEnglish:isNaturalEnglish(row)};
    let standard=false;
    for(const [j,track] of tracks.entries()){
      const col=ordinary[j].find(c=>Number.isFinite(row[c.i])&&row[c.i]>0);
      const rule=guide.counseling?.[i]?.[j];
      if(guide.counseling?!rule:!col)continue;
      const shared=(slug==='kau'||slug==='kyonggi')&&guide.majors?.[raw]?name:undefined;
      const entry={...common,seats:rule?.seats??(col?row[col.i]:undefined),label:col?.label.endsWith('최대')?'최대':'',...rule};
      if(shared){entry.group=shared;entry.label='공동 모집';}
      if(entry.routes){
        for(const route of entry.routes){
          const item=examRouteEntry(entry,route);
          units.push({...base,name:item.unit,track,entries:[item]});
        }
      }else units.push({...base,track,entries:[selection2027(guide,slug,row,track,entry)]});
      standard=true;
    }
    if(standard&&slug!=='duksung')continue;
    const entries=special.flatMap(({i,label})=>{
      const n=row[i], stated=typeof n==='string'?n.replace(/\s/g,''):'';
      if(Number.isFinite(n)&&n>0)return [{...common,naturalEnglish:false,label,seats:n}];
      return nonNumericSeats.test(stated)?[{...common,naturalEnglish:false,label:label+' '+stated}]:[];
    });
    if(entries.length)units.push({...base,track:'특별전형',entries});
  }
  return units;
}
