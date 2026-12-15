// 공용 반 목록과 월별 시험지는 서로 다른 문서로 저장하고 함께 갱신한다.
const dailyBranches = {부평:'bp', 강남:'gn', 신촌:'sc', 노원:'nw', 외부생:'ext'};
const dailyRoot = 'projects/trnasfer-2982c/databases/(default)/documents';
const dailyAPI = 'https://firestore.googleapis.com/v1/';
const dailyBytes = new TextEncoder();

async function dailyHash(text) {
  const hash = await crypto.subtle.digest('SHA-256',dailyBytes.encode(text));
  return Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,'0')).join('');
}

async function dailyRequest(path, writes) {
  const options = {cache:'no-store',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(20000)};
  if (writes) Object.assign(options,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({writes})});
  const response = await fetch(dailyAPI+path,options);
  if (!writes && response.status===404) return null;
  const result = await response.json();
  if (!response.ok) {
    if ([409,412].includes(response.status) || result.error?.status==='FAILED_PRECONDITION')
      throw Error('다른 PC에서 진도가 바뀌었습니다. 최신 진도를 다시 불러오세요.');
    throw Error('공용 진도 연결을 확인해 주세요. ('+response.status+')');
  }
  return result;
}

async function dailyStore(secret, branch) {
  if (!/^[\w-]{43}$/.test(secret) || !Object.hasOwn(dailyBranches,branch))
    throw Error('교직원 링크와 분원을 확인해 주세요.');
  const cap = await dailyHash('daily-progress-v1:'+secret);
  const root = dailyRoot+'/dailyProgress/'+cap+'/'+dailyBranches[branch];
  const raw = await crypto.subtle.digest('SHA-256',dailyBytes.encode('daily-content-v1:'+secret));
  const key = await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['encrypt','decrypt']);

  async function open(doc) {
    if (!doc) return null;
    const bytes = Uint8Array.from(atob(doc.fields.sealed.bytesValue),ch=>ch.charCodeAt(0));
    const data = await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12),
      additionalData:dailyBytes.encode(doc.name)},key,bytes.slice(12));
    const stream = new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'));
    return {data:await new Response(stream).json(),time:doc.updateTime,version:Number(doc.fields.version.integerValue)};
  }
  async function seal(name, data, previous) {
    const stream = new Blob([JSON.stringify(data)]).stream().pipeThrough(new CompressionStream('gzip'));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const encrypted = await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:dailyBytes.encode(name)},
      key,await new Response(stream).arrayBuffer());
    const bytes = new Uint8Array(12+encrypted.byteLength);
    bytes.set(iv); bytes.set(new Uint8Array(encrypted),12);
    if (bytes.length>900000) throw Error('월별 출제 자료가 큽니다. 교체한 교재 용량을 확인해 주세요.');
    let binary='';
    for (let i=0;i<bytes.length;i+=8192) binary+=String.fromCharCode(...bytes.subarray(i,i+8192));
    const fields={sealed:{bytesValue:btoa(binary)},version:{integerValue:String((previous?.version||0)+1)}};
    return {update:{name,fields},currentDocument:previous?{updateTime:previous.time}:{exists:false}};
  }
  async function list() {
    const names=[];
    let page='';
    do {
      const result=await dailyRequest(root+'?pageSize=100'+(page?'&pageToken='+encodeURIComponent(page):''));
      for (const doc of result?.documents||[]) names.push((await open(doc)).data.room);
      page=result?.nextPageToken;
    } while (page);
    return names.sort((a,b)=>a.localeCompare(b,'ko'));
  }
  async function room(name) {
    const room=name.normalize('NFC').trim();
    if (!room || room.length>60) throw Error('수강반 이름을 60자 이내로 입력해 주세요.');
    const path = root+'/'+await dailyHash(room);
    const head = await open(await dailyRequest(path));
    const periods = head?.data.periods || {};
    async function read(month) {
      if (!periods[month]) return null;
      const record=await open(await dailyRequest(path+'/months/'+month));
      if (!record || record.version!==periods[month].version)
        throw Error('진도가 변경됐습니다. 다시 불러오세요.');
      return record;
    }
    async function save(month, data, previous) {
      const next={...periods,[month]:{first:data.plan.first,last:data.plan.last,version:(previous?.version||0)+1}};
      const writes=await Promise.all([seal(path,{room,periods:next},head),
        seal(path+'/months/'+month,data,previous)]);
      try {
        await dailyRequest(dailyRoot+':commit',writes);
      } catch(error) {
        // Firestore가 버전 조건보다 문서 규칙을 먼저 검사해도 충돌을 구분한다.
        const current=await dailyRequest(path);
        if (current?.updateTime!==head?.time)
          throw Error('다른 PC에서 먼저 저장했습니다. 다시 불러오기로 최신 진도를 확인하세요.');
        throw error;
      }
    }
    return {room,periods,read,save};
  }
  return {list,room};
}

function dailySummary(record) {
  return record.classes[0].subjects.map(subject=>{
    const last=subject.end.last;
    const span=last?(last.parts||[[last.s,last.e]]).map(([s,e])=>s===e?s:s+'~'+e).join(' + '):'';
    return subject.bookName+' · '+(last?last.date.slice(5).replace('-','/')+' '+subject.unit+' '+span+' → ':'')+
      '다음 '+subject.unit+' '+subject.end.nextDay;
  }).join('　');
}
