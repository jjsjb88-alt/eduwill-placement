// Identity rules are shared by admission lookup, report reconciliation and evidence review.
export const ADMISSION_YEAR=2027;
export const MODEL_VERSION='20261201-integrity-1';
export const normalizeTrack=value=>String(value??'').normalize('NFKC').replace(/\s/g,'').replace(/편입(?:학)?$/u,'');
export const normalizeUnit=value=>String(value??'').replace(/[*★Ⓜ❖]+$/u,'').normalize('NFKC').replace(/[\s·ㆍ・/／-]/gu,'').toLowerCase();
const campusAliases=new Map([
  ['서울c','서울'],['국제c','국제'],['수원c','수원'],['죽전c','죽전'],['천안c','천안'],
  ['안성','다빈치'],['바이오메디컬','바이오메디'],['에리카','ERICA'],['erica','ERICA'],['글로컬','글로컬'],['glocal','글로컬'],
  ['wise','WISE'],['와이즈','WISE'],['미래','미래'],['다빈치','다빈치']
]);
export function normalizeCampus(value,school){
  const text=String(value??'').normalize('NFKC').replace(/원장\s*통합/gu,'').replace(/\s|캠퍼스|교정/gu,'').trim();
  if(!text||['미배정','미기재','미확인','확인필요','-','—'].includes(text))return '';
  if(school==='명지대학교'){
    if(text==='인문')return '서울';
    if(text==='자연')return '용인';
  }
  return campusAliases.get(text.toLowerCase())||text;
}
export function campusList(value,school){
  const items=Array.isArray(value)?value:String(value??'').split(/[·ㆍ,／/|]/u);
  return [...new Set(items.map(place=>normalizeCampus(place,school)).filter(Boolean))].sort();
}
const namedCampuses=/^(.*대학교)\s*\((서울|국제|글로벌|수원|용인|죽전|천안|ERICA|에리카|글로컬|WISE|미래|세종|다빈치|안성|바이오메디|바이오메디컬|시흥|성심|성의|성신)(?:\s*캠퍼스)?\)$/iu;
export function schoolIdentity(value){
  const raw=String(value??'').normalize('NFKC').trim();
  const match=raw.match(namedCampuses)||raw.match(/^(명지대학교)\s*\((인문|자연)(?:\s*캠퍼스)?\)$/u);
  return {school:match?match[1]:raw,campus:match?normalizeCampus(match[2],match[1]):''};
}
export function unitIdentity(school,campus,track,name){
  const base=schoolIdentity(school).school;
  return JSON.stringify([ADMISSION_YEAR,base,normalizeCampus(campus,base),normalizeTrack(track),normalizeUnit(name)]);
}
export const legacyRecordKey=row=>[row.school,row.campus,row.department,row.field,row.track].join('|');
export function recordFromKey(key){
  const parts=key.split('|');
  if(parts.length!==5)return null;
  const [school,campus,department,field,track]=parts;
  return {school,campus,department,field,track};
}
