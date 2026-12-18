// Annual guide data, independent of the student's scores and the historical samples.
const collegeRules={
  inha:'일반편입은 계열 모집에 한해 1단계에서 단과대학별 정원의 10배수 이내로 선발합니다. 최종 선발에는 모집단위별 상한이 적용됩니다.',
  kw:'같은 모집 묶음의 지원자를 총점순으로 선발합니다. 학과·전공별 상한과 여러 전공이 함께 쓰는 학부 상한을 확인하세요.',
  skku:'학사는 컴퓨터교육과를 제외하고 단과대학별 정원에 따라 총점순으로 선발합니다.',
  cuk:'인문사회계열과 자연공학계열은 계열 안에서 성적순으로 선발합니다. 별도 정원이 있는 학과는 제외됩니다.',
  ewha:'학사는 인문·자연·간호·국제 계열별로 선발하며 모집단위별 상한을 적용합니다.',
  hufs:'학사는 캠퍼스와 계열별로 선발합니다. 계열 순위와 모집단위별 상한을 함께 적용합니다.',
  'smu-seoul':'일반편입 중 계열로 선발하는 모집단위입니다. 영어교육과·데이터과학전공·예체능과 학사편입은 개별 모집입니다.',
  'smu-cheonan':'천안은 일반·학사에서 일부 모집단위의 정원을 계열별로 공유합니다.',
  sejong:'유형2는 계열 모집입니다. 같은 학과에 개별 모집이 있으면 지원한 모집단위를 확인하세요.',
  kau:'대학 단위로 모집합니다. 입학 후 선택할 수 있는 전공의 범위를 모집요강에서 확인하세요.',
  yonsei:'학사는 전체 70명 이내입니다. 대학별 규모와 모집단위별 상한을 구분해 보세요.'
};

export function selectionScope(state,track){
  if(state?.status!=='offered'||state.entries.length!==1||!['일반','학사'].includes(track))return null;
  const e=state.entries[0],slug=state.guideSlug;
  if(e.individual)return null;
  // A faculty cap is nested inside a college pool. It is never the college quota.
  const arts=slug==='kookmin'&&['음악학부 관현악전공','공연예술학부 무용전공'].includes(e.unit);
  const name=e.pool?.replace(/(?: 공동)? \d+명(?: 내외| 이내)?$/,'')||
    e.group?.replace(/ 공동$/,'')||((e.shared||arts)&&e.unit);
  if(!name)return null;
  const college=!!collegeRules[slug]&&(slug!=='sejong'||name.endsWith('계열'));
  const scope=college?'college':'faculty';
  const note=college?collegeRules[slug]:'같은 모집단위에 속한 전공이 정원을 공유합니다. 전공마다 이 인원을 뽑는 것은 아닙니다.';
  const seats=e.pool||(Number.isInteger(e.seats)?name+' 공동 '+e.seats+'명':name);
  const location=slug?.startsWith('smu-')?state.currentCampus:'';
  const key=[slug,state.currentCampus,track,name].join('|');
  return {scope,key,name,note,seats,label:[location,track,seats].filter(Boolean).join(' · ')};
}
