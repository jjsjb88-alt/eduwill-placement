// 2027 일반·학사 모집표의 캠퍼스·전형·고사 구분을 사용한다. 과거 학과의 계열로 대체하지 않는다.
const mathUos=new Set(['화학공학과','기계정보공학과','토목공학과','수학과','물리학과','건축학부 건축공학전공','교통공학과','공간정보공학과','인공지능학과']);
const mathSookmyung=new Set(['화학과','수학과','통계학과','화공생명공학부','지능형전자시스템전공','신소재물리전공','기계시스템학부']);
const mixedSchools=new Set(['aju','cuk','dgu','hongik','hufs','inha','kau','konkuk','kookmin','kw','kyonggi','myongji','skku','sogang','ssu']);
export function writtenExam({slug,name,field,track,campus,entries}){
  if(!['일반','학사'].includes(track))return null;
  const {label,naturalEnglish,scoreNote}=entries[0];
  if(slug==='cau'&&/^수학\([가나]\)/.test(label))return '수학';
  if(scoreNote)return '별도 전형';
  if(naturalEnglish)return '영어';
  const natural=field==='자연',human=field==='인문';
  switch(slug){
    // 이화여대 모집요강 6쪽. 물리교육과 지구과학교육은 수학 응시.
    case 'ewha':
      if(/^생명과학과|생물교육전공/.test(name))return '생명과학';
      if(name==='물리학과')return '물리';
      if(/화학·나노과학과|화공신소재공학과|화학교육전공/.test(name))return '화학';
      if(name.startsWith('약학부'))return '별도 전형';
      if(human||field==='국제'||/간호학부|식품영양학과|융합보건학과/.test(name))return '영어';
      return natural?'수학':null;
    case 'cau': case 'tuk': case 'hansung':
      return ['영어','수학','영어·수학'].includes(label)?label:'별도 전형';
    case 'khu':
      if(name==='한의학과(인문)')return '영어';
      if(/^(의학과|치의학과|한의학과|약학과|한약학과|약과학과)/.test(name))return '화학·생물학';
      if(field==='체육(필답형)')return '영어';
      return natural?'수학':human?'영어':null;
    case 'sejong':
      if(/창의소프트|디자인이노베이션|만화애니메이션/.test(name))return '별도 전형';
      if(name==='체육학과')return '영어';
      return natural?'수학':human?'영어':null;
    case 'dku':return natural?'수학':human||name==='체육교육과'?'영어':null;
    case 'hanyang': case 'gachon':return natural?'수학':human?'영어':null;
    case 'sookmyung':
      if(mathSookmyung.has(name))return '수학';
      if(name==='약학부')return '영어·수학';
      return human?'영어':null;
    case 'uos':
      if(mathUos.has(name))return '수학';
      if(human||name==='스포츠과학과')return '영어';
      return natural&&!name.includes('건축학전공')?'영어·수학':null;
    case 'inha':return natural?'영어·수학':'영어';
    case 'dgu':if(name==='영화영상학과')return '영어';break;
    case 'ddu':if(name==='약학과')return '별도 전형';return field==='예체능'?'별도 전형':'영어';
    case 'syu': case 'duksung': case 'swu': case 'suwon':
      return human||natural&&name!=='약학과'?'영어':null;
    case 'kyonggi':return natural?'영어·수학':'영어';
    case 'kookmin':if(name.includes('건축설계전공'))return '면접';break;
    case 'hongik':if(campus==='세종')return '별도 전형';break;
    case 'cuk':if(/^(신학과|약학과)$/.test(name))return '별도 전형';break;
    case 'aju':if(name==='금융공학과')return '영어·수학';break;
  }
  if(mixedSchools.has(slug))return natural?'영어·수학':human?'영어':null;
  return null;
}
