// 2027 모집표에 있는 정원과 상한은 별도 열이다. 병합된 셀은 같은 범위 안에서만 찾는다.
function sharedQuota(guide,slug,row,track){
  const rows=guide.rows;
  if(slug==='ewha'){
    const n={인문:36,자연:23,간호:2,국제:2}[row[2]];
    if(n)return row[2]+'계열 공동 '+n+'명';
  }
  if(slug==='hufs'){
    const total=rows.find(r=>r[1]===row[1]&&r[2]===row[2]&&r[6])?.[6];
    if(total)return row[1]+' '+row[2]+'계열 공동 '+total.split(' ').at(-1);
  }
  if(slug==='yonsei'){
    const size=rows.find(r=>r[1]===row[1]&&r[4])?.[4];
    if(size)return row[1]+' '+size;
  }
  if(slug==='smu-seoul'||slug==='smu-cheonan'){
    const group=rows.find(r=>r[0].endsWith('계열 공동')&&guide.majors[r[0]]?.includes(row[0]));
    const total=group?.[track==='일반'?2:4];
    if(total)return group[0]+' '+total+'명';
  }
  if(slug==='inha'||slug==='kw'){
    const col=track==='일반'?3:5;
    for(let i=rows.indexOf(row);i>=0&&rows[i][2]===row[2];i--){
      const value=rows[i][col];
      if(value==null)continue;
      if(/^공동 \d+$/.test(value))return row[2].replace(/\s/g,'')+' '+value+'명';
      break;
    }
  }
}

// Historical data is keyed by the competition table's campus, track and exact unit.
export function pastSelection(history,school,campus,track,name){
  if(!history||!['일반','학사'].includes(track))return [];
  let code=school.replace(/대학교$/,'대');
  if(code==='한국외국어대')code='한국외대';
  if(['상명대','한국외대','연세대','경기대','성균관대','고려대','동국대'].includes(code)){
    if(!campus)return [];
    if(code==='성균관대')campus=campus.startsWith('인문')?'인문':campus.startsWith('자연')?'자연':campus;
    if(code==='경기대'||campus!=='서울')code+='('+campus+')';
  }
  const key=[code,track==='일반'?'general':'bachelor',name.replace(/[\s/·ㆍ・]/gu,'')].join('|');
  return history[key]||[];
}

// Only the 2027 guide supplies this mapping. Never reuse it for a prior admission year.
export function selection2027(guide,slug,row,track,entry){
  if(!entry?.label?.includes('최대')){
    if(entry?.seats>0&&!entry.group&&['inha','kw','smu-seoul','smu-cheonan'].includes(slug))return {...entry,individual:true};
    return entry;
  }
  const pool=sharedQuota(guide,slug,row,track);
  const scope=entry.group?entry.group+' 공동':row[0].endsWith('전공')?'전공':row[0].endsWith('학부')?'학부':'학과';
  const limit=scope+' 최대 '+entry.seats+'명';
  const selection=slug==='yonsei'?'대학별 선발':slug==='kw'?'공동선발':'계열선발';
  return {...entry,selection,pool,limit};
}

export function selectionText(entry){
  if(entry.limit)return [entry.selection,entry.pool,entry.limit].filter(Boolean).join(' · ');
  const group=entry.group||(entry.shared&&entry.unit);
  if(group&&Number.isInteger(entry.seats))return group.replace(/ 공동$/,'')+' 공동 '+entry.seats+'명';
  return '';
}
