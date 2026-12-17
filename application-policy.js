import {legacyRecordKey,recordFromKey} from './admission-identity.js?v=20261201-integrity-1';

// Keep the Firestore five-part key intact. An old key can belong to only one
// current choice; a split department must never confirm several choices at once.
export function createApplicationPolicy(schools){
  const entries=new Map(),owners=new Map();
  for(const school of schools)for(const row of school.rows){
    const state=row.admission;
    const record={school:school.school,campus:state?.currentCampus??row[2],department:row[0],field:row[1],track:row[3]};
    const key=legacyRecordKey(record),aliases=new Set([key,...(state?.recordAliases||[])]);
    entries.set(key,{record,state,aliases});
    for(const alias of aliases){if(!owners.has(alias))owners.set(alias,new Set());owners.get(alias).add(key);}
  }
  for(const entry of entries.values())for(const alias of entry.aliases)
    if(owners.get(alias).size!==1)entry.aliases.delete(alias);
  return entries;
}
export function confirmedKeys(row,records,policy){
  if(!row)return [];
  const key=legacyRecordKey(row),entry=policy.get(key);
  // Ambiguous historical keys are kept in Previous applications for review.
  const candidates=entry?entry.aliases:new Set([key]);
  return [...candidates].filter(k=>records.has(k));
}
export function canConfirm(row,policy){return !!row&&policy.get(legacyRecordKey(row))?.state?.canApply===true;}
export function planApplicationChange(row,confirmed,records,policy){
  if(!row)return [];
  const existing=confirmedKeys(row,records,policy);
  if(confirmed){
    // Already confirmed (possibly under a legacy key): nothing to write, never a duplicate.
    if(existing.length)return [];
    if(!canConfirm(row,policy))throw Error('현재 모집·연결 근거를 확인한 뒤 지원을 확정할 수 있습니다.');
    const clean=recordFromKey(legacyRecordKey(row));
    if(!clean)throw Error('지원 기록 식별자를 확인해야 합니다.');
    // The display label changed, but confirmed records retain the existing Firestore enum.
    const verdict=['성적 자료 없음','확인 필요'].includes(row.verdict)?'판정 자료 없음':row.verdict;
    return [{row:{...clean,verdict},confirmed:true}];
  }
  return existing.map(key=>({row:{...recordFromKey(key),verdict:row.verdict},confirmed:false}));
}
