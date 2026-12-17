'use strict';
const $=id=>document.getElementById(id);
const day=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul'}).format(new Date());
const esc=value=>String(value).replace(/[&<>"']/g,ch=>'&#'+ch.charCodeAt(0)+';');
const msg=text=>{$('sourceState').textContent=text;};
window.studentCalendar=async()=>{
  const token=location.hash.slice(1);
  if(!token){
    const response=await fetch('../schedule/calendar.json',{cache:'no-store'});
    if(!response.ok)throw Error();
    return response.json();
  }
  if(!/^[0-9a-f]{64}$/.test(token))throw Error();
  const enc=new TextEncoder();
  const hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('');
  const id=hex(await crypto.subtle.digest('SHA-256',enc.encode(token)));
  const url='https://firestore.googleapis.com/v1/projects/trnasfer-2982c/databases/(default)/documents/diaryViews2027/'+id;
  const r=await fetch(url,{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(10000)});
  if(r.status===403||r.status===404)return {error:'만료되거나 해제된 링크입니다. 담당 선생님께 새 링크를 요청해 주세요.'};
  if(!r.ok)throw Error();
  const data=await r.json();
  const raw=Uint8Array.from(atob(data.fields.body.stringValue),s=>s.charCodeAt(0));
  const key=await crypto.subtle.importKey('raw',Uint8Array.from(token.match(/../g),h=>parseInt(h,16)),'AES-GCM',false,['decrypt']);
  const clear=await crypto.subtle.decrypt({name:'AES-GCM',iv:raw.slice(0,12)},key,raw.slice(12));
  return JSON.parse(new TextDecoder().decode(clear));
};
window.addEventListener('hashchange',()=>location.reload());
