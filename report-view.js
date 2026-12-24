import {sharedBand,showSharedBand} from './shared-band.js?v=20261224-exam';
import {selectionScope} from './selection-scope.js?v=20261217';
import {selectionText,pastSelection} from './quotas/selection.js?v=20261217-pools';
import {floorPanels} from './floor-history.js?v=20261211-school-low';
import {departmentMatcher} from './department-search.js';
import {renderStrategyDocument} from './counseling-strategy.js?v=20261217-pools';
'use strict';
/* Staff-only practice signal from observed national mocks and comparable papers. */
(function(root){
  'use strict';
  const dayMs = 86400000;
  const time = value => {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return NaN;
    const t = Date.parse(value + 'T00:00:00Z');
    return Number.isFinite(t) && new Date(t).toISOString().slice(0, 10) === value ? t : NaN;
  };
  const bupyeong = value => /^(?:에듀윌(?:편입)?)?부평(?:편입(?:학원)?|학원|캠퍼스|분원|점)?$/.test(String(value ?? '').replace(/\s/g, ''));
  const nationwide = value => /^(?:에듀윌(?:편입)?\s*)?전국(?:\s*모의고사)?(?:\s*영어)?$/.test(String(value ?? '').trim());

  function observations(record) {
    if (!record || record.estimated || !Number.isFinite(record.val) ||
        !nationwide(record.exam_series)) return [];
    const from = time(record.period?.from), to = time(record.period?.to);
    const sameYear = Number.isFinite(from) && Number.isFinite(to) && from <= to &&
      record.period.from.slice(0, 4) === record.period.to.slice(0, 4);
    return (record.records || []).flatMap(r => {
      const value = r.normalized?.value;
      if (r.attended === false || r.is_summary || !Number.isFinite(value) || value < 0 || value > 100 ||
          /수학|주간|선행|배치고사/.test(r.label || '')) return [];
      const explicit = String(r.label || '').match(/\b(20\d{2})[-./]\s?(\d{1,2})[-./]\s?(\d{1,2})(?!\d)/);
      let date;
      if (explicit) {
        date = time(explicit[1] + '-' + explicit[2].padStart(2, '0') + '-' + explicit[3].padStart(2, '0'));
        if ((Number.isFinite(from) && date < from) || (Number.isFinite(to) && date > to)) return [];
      } else if (sameYear) {
        const month = Number(String(r.label || '').match(/(?:^|\D)(1[0-2]|0?[1-9])\s*월/)?.[1]);
        if (month >= 1 && month <= 12) {
          date = Date.UTC(Number(record.period.from.slice(0, 4)), month, 0);
          if (date < from || date > to) return [];
        }
      }
      return Number.isFinite(date) ? [{date, value}] : [];
    });
  }

  function estimate(grid, percentile, max) {
    const i = grid.findIndex(r => r[0] >= percentile);
    if (i < 0) return null;
    const hi = grid[i], lo = hi[0] === percentile ? hi : grid[i - 1];
    if (!lo || hi[0] - lo[0] > 10 || hi[4] !== max || lo[4] !== max) return null;
    return {
      expected: lo === hi ? hi[1] : lo[1] + (hi[1] - lo[1]) * (percentile - lo[0]) / (hi[0] - lo[0]),
      error: Math.max(lo[2], hi[2]), n: Math.min(lo[3], hi[3])
    };
  }

  function review({branch, attempts, mock, reference}) {
    const results = new Map();
    if (!bupyeong(branch) || attempts.some(a => a.branch && !bupyeong(a.branch))) return results;
    const scores = observations(mock);
    const bySchool = new Map();
    const used = new Set();
    for (const a of attempts) {
      if (!bupyeong(a.branch) || !Number.isFinite(a.score) || !Number.isFinite(a.max)) continue;
      const id = a.year + '|' + a.stem, date = time(a.date);
      if (used.has(id) || !Number.isFinite(date) || !reference?.[id]) continue;
      const [closest] = scores.filter(s => s.date <= date && date - s.date <= 60 * dayMs).sort((x, y) => y.date - x.date);
      if (!closest || new Set(scores.filter(s => s.date === closest.date).map(s => s.value)).size > 1) continue;
      const predicted = estimate(reference[id], closest.value, a.max);
      if (!predicted) continue;
      used.add(id);
      const gap = predicted.expected - a.score;
      if (gap <= predicted.error) continue;
      const rows = bySchool.get(a.school) || [];
      rows.push({...a, ...predicted, gap, percentile:closest.value});
      bySchool.set(a.school, rows);
    }
    for (const [school, rows] of bySchool) {
      if (new Set(rows.map(r => String(r.year))).size >= 2) results.set(school, rows);
    }
    return results;
  }

  root.BupyeongPractice = {bupyeong, review};
})(typeof window !== 'undefined' ? window : module.exports);

const PRACTICE_REFERENCE={"2022|가천대학교_인문계1교시B형":[[10,33.68,24.55,51,100],[20,35.68,24.55,51,100],[30,37.67,24.55,51,100],[40,39.67,24.55,51,100],[50,41.67,24.55,51,100],[60,43.66,24.55,51,100],[70,45.66,24.55,51,100],[80,47.65,24.55,51,100],[90,49.65,24.55,51,100]],"2022|건국대학교_인문예체능":[[10,37.56,18.5,51,100],[20,42.12,18.5,51,100],[30,46.68,18.5,51,100],[40,51.24,18.5,51,100],[50,55.8,18.5,51,100],[60,60.36,18.5,51,100],[70,64.92,18.5,51,100],[80,69.47,18.5,51,100],[90,74.03,18.5,51,100]],"2022|서강대학교_일반편입":[[10,36.88,18.52,48,100],[20,39.96,18.52,48,100],[30,43.03,18.52,48,100],[40,46.11,18.52,48,100],[50,49.18,18.52,48,100],[60,52.26,18.52,48,100],[70,55.34,18.52,48,100],[80,58.41,18.52,48,100],[90,61.49,18.52,48,100]],"2022|서울여자대학교_영어오전반":[[20,47.57,20.89,47,100],[30,50.58,20.89,47,100],[40,53.58,20.89,47,100],[50,56.59,20.89,47,100],[60,59.6,20.89,47,100],[70,62.6,20.89,47,100],[80,65.61,20.89,47,100],[90,68.62,20.89,47,100]],"2022|성균관대학교_인문계":[[10,31.33,18.52,52,100],[20,35.66,18.52,52,100],[30,39.98,18.52,52,100],[40,44.31,18.52,52,100],[50,48.64,18.52,52,100],[60,52.96,18.52,52,100],[70,57.29,18.52,52,100],[80,61.62,18.52,52,100],[90,65.94,18.52,52,100]],"2022|숭실대학교_인문계":[[10,42.82,19.53,55,100],[20,45.94,19.53,55,100],[30,49.07,19.53,55,100],[40,52.19,19.53,55,100],[50,55.32,19.53,55,100],[60,58.45,19.53,55,100],[70,61.57,19.53,55,100],[80,64.7,19.53,55,100],[90,67.82,19.53,55,100]],"2022|인하대학교_영어인문":[[10,28.24,13.49,49,70],[20,30.2,13.49,49,70],[30,32.16,13.49,49,70],[40,34.12,13.49,49,70],[50,36.08,13.49,49,70],[60,38.04,13.49,49,70],[70,40,13.49,49,70],[80,41.96,13.49,49,70],[90,43.92,13.49,49,70]],"2023|건국대학교_인문예체능":[[20,49.6,22.7,46,100],[30,52.05,22.7,46,100],[40,54.49,22.7,46,100],[50,56.93,22.7,46,100],[60,59.38,22.7,46,100],[70,61.82,22.7,46,100],[80,64.26,22.7,46,100],[90,66.7,22.7,46,100]],"2023|서강대학교_일반편입":[[10,39.68,20.68,37,100],[20,43.09,20.68,37,100],[30,46.49,20.68,37,100],[40,49.9,20.68,37,100],[50,53.31,20.68,37,100],[60,56.71,20.68,37,100],[70,60.12,20.68,37,100],[80,63.52,20.68,37,100],[90,66.93,20.68,37,100]],"2023|서울여자대학교_영어오전반":[[50,60.5,17.9,28,100],[60,62.87,17.9,28,100],[70,65.24,17.9,28,100],[80,67.61,17.9,28,100]],"2023|숭실대학교_인문계":[[10,55.41,14.47,41,100],[20,58.22,14.47,41,100],[30,61.03,14.47,41,100],[40,63.84,14.47,41,100],[50,66.64,14.47,41,100],[60,69.45,14.47,41,100],[70,72.26,14.47,41,100],[80,75.07,14.47,41,100],[90,77.88,14.47,41,100]],"2023|한국외국어대학교_T1A형":[[10,44.64,20.52,52,100],[20,47.28,20.52,52,100],[30,49.92,20.52,52,100],[40,52.57,20.52,52,100],[50,55.21,20.52,52,100],[60,57.85,20.52,52,100],[70,60.5,20.52,52,100],[80,63.14,20.52,52,100],[90,65.78,20.52,52,100]],"2024|가천대학교_영어A형":[[10,40.64,22.66,34,100],[20,43.32,22.66,34,100],[30,46,22.66,34,100],[50,51.36,22.66,34,100],[60,54.04,22.66,34,100],[70,56.71,22.66,34,100],[80,59.39,22.66,34,100],[90,62.07,22.66,34,100]],"2024|건국대학교_인문예체능":[[10,43.07,20.52,39,100],[20,46.68,20.52,39,100],[30,50.28,20.52,39,100],[40,53.89,20.52,39,100],[50,57.5,20.52,39,100],[60,61.11,20.52,39,100],[70,64.71,20.52,39,100],[80,68.32,20.52,39,100],[90,71.93,20.52,39,100]],"2024|서강대학교_일반편입":[[10,42.09,20.27,38,100],[20,45.19,20.27,38,100],[30,48.28,20.27,38,100],[40,51.37,20.27,38,100],[50,54.47,20.27,38,100],[60,57.56,20.27,38,100],[70,60.65,20.27,38,100],[80,63.75,20.27,38,100],[90,66.84,20.27,38,100]],"2024|서울여자대학교_영어오전반":[[10,50.4,21.21,34,100],[20,52.49,21.21,34,100],[30,54.58,21.21,34,100],[40,56.67,21.21,34,100],[50,58.77,21.21,34,100],[60,60.86,21.21,34,100],[70,62.95,21.21,34,100],[80,65.04,21.21,34,100],[90,67.14,21.21,34,100]],"2024|성균관대학교_인문계":[[20,51.87,18.71,31,100],[30,53.7,18.71,31,100],[40,55.53,18.71,31,100],[50,57.36,18.71,31,100],[60,59.19,18.71,31,100],[70,61.02,18.71,31,100],[80,62.85,18.71,31,100],[90,64.68,18.71,31,100]],"2024|숭실대학교_인문계":[[10,51.51,16.41,34,100],[20,53.21,16.41,34,100],[30,54.9,16.41,34,100],[40,56.6,16.41,34,100],[50,58.3,16.41,34,100],[60,60,16.41,34,100],[70,61.69,16.41,34,100],[80,63.39,16.41,34,100],[90,65.09,16.41,34,100]],"2024|한국외국어대학교_T1A형":[[20,45.61,26.05,36,100],[30,48.56,26.05,36,100],[40,51.5,26.05,36,100],[50,54.44,26.05,36,100],[60,57.39,26.05,36,100],[70,60.33,26.05,36,100],[80,63.28,26.05,36,100],[90,66.22,26.05,36,100]],"2024|한양대학교_영어A형":[[10,34.8,21.57,35,91],[20,37.68,21.57,35,91],[30,40.57,21.57,35,91],[40,43.45,21.57,35,91],[50,46.33,21.57,35,91],[60,49.21,21.57,35,91],[70,52.09,21.57,35,91],[80,54.98,21.57,35,91],[90,57.86,21.57,35,91]],"2025|가천대학교_영어A형":[[10,43.68,32.35,36,100],[20,45.8,32.35,36,100],[30,47.92,32.35,36,100],[40,50.04,32.35,36,100],[50,52.16,32.35,36,100],[60,54.29,32.35,36,100],[70,56.41,32.35,36,100],[80,58.53,32.35,36,100],[90,60.65,32.35,36,100]],"2025|건국대학교_인문예체능":[[10,53.35,19.05,40,100],[20,55.83,19.05,40,100],[30,58.31,19.05,40,100],[40,60.79,19.05,40,100],[50,63.27,19.05,40,100],[60,65.75,19.05,40,100],[70,68.23,19.05,40,100],[80,70.71,19.05,40,100],[90,73.19,19.05,40,100]],"2025|서강대학교_일반편입":[[30,48.19,20.89,37,100],[40,49.97,20.89,37,100],[50,51.75,20.89,37,100],[60,53.53,20.89,37,100],[70,55.31,20.89,37,100],[80,57.09,20.89,37,100],[90,58.87,20.89,37,100]],"2025|서울여자대학교_영어오전반":[[30,54.1,23.83,35,100],[40,57.07,23.83,35,100],[50,60.03,23.83,35,100],[60,63,23.83,35,100],[70,65.96,23.83,35,100],[80,68.93,23.83,35,100],[90,71.89,23.83,35,100]],"2025|성균관대학교_인문계":[[40,51.52,19.87,33,100],[50,54.55,19.87,33,100],[60,57.58,19.87,33,100],[70,60.61,19.87,33,100],[80,63.64,19.87,33,100],[90,66.67,19.87,33,100]],"2025|숭실대학교_인문계":[[30,60.04,14.76,38,100],[40,62.69,14.76,38,100],[50,65.34,14.76,38,100],[60,67.99,14.76,38,100],[70,70.63,14.76,38,100],[80,73.28,14.76,38,100],[90,75.93,14.76,38,100]],"2025|아주대학교_인문계열":[[30,22.61,13.01,36,50],[40,24.13,13.01,36,50],[50,25.65,13.01,36,50],[60,27.16,13.01,36,50],[70,28.68,13.01,36,50],[80,30.2,13.01,36,50],[90,31.71,13.01,36,50]],"2025|한국외국어대학교_T1A형":[[10,42.29,19.9,39,100],[20,46.35,19.9,39,100],[30,50.41,19.9,39,100],[40,54.47,19.9,39,100],[50,58.53,19.9,39,100],[60,62.59,19.9,39,100],[70,66.65,19.9,39,100],[80,70.71,19.9,39,100],[90,74.77,19.9,39,100]],"2025|한양대학교_영어A형":[[30,46.37,18.07,36,100],[40,49.15,18.07,36,100],[50,51.93,18.07,36,100],[60,54.72,18.07,36,100],[70,57.5,18.07,36,100],[80,60.28,18.07,36,100],[90,63.07,18.07,36,100]]};
(() => {
  const $ = id => document.getElementById(id);
  const utf8 = s => new TextEncoder().encode(s);
  const from64 = s => Uint8Array.from(atob(s), c=>c.charCodeAt(0));
  const normalize = s => s.normalize('NFKC').replace(/\s/g,'').toLowerCase();
  const bands=['전체','적정','안정','도전','판정 자료 없음'];
  const kauName='한국항공대학교', airBusiness='항공·경영대학';
  const isAirBusiness=(school,name)=>school===kauName&&name===airBusiness;
  const matchesTrack=(track,row)=>reportModel.matchesTrack(track,row);
  let access, master, report, selected, band, serial=0;
  let reportModel, currentMatch, historicalModel, reportCatalog;
  let radarProfiles, analysisRow;
  const supplementIndexes=new Map();
  const el=(tag,text,cls)=>{
    const node=document.createElement(tag);
    if(text!=null)node.textContent=text;
    if(cls)node.className=cls;
    return node;
  };
  const badge=b=>el('span',b,'band '+b);
  let strategyDocument;
  const strategyDialog=$('strategyDialog');
  $('closeStrategy').onclick=()=>strategyDialog.close();
  $('openStrategy').onclick=()=>{
    if(!report||!strategyDocument)return;
    $('strategyDocument').replaceChildren(...renderStrategyDocument(report,strategyDocument,reportCatalog));
    strategyDialog.showModal();
    strategyDialog.scrollTop=0;
  };
  const challengeGaps=new WeakMap(),signals=new WeakMap();
  function gapText(distance){
    if(distance==null)return '차이 미산출';
    if(distance>0&&distance<.01)return '적정까지 0.01점 미만';
    return '적정까지 '+distance.toLocaleString('ko-KR',{minimumFractionDigits:1,maximumFractionDigits:2})+'점';
  }
  async function decrypt(key, bytes, label){
    const raw=bytes instanceof Uint8Array?bytes:new Uint8Array(bytes);
    return crypto.subtle.decrypt({name:'AES-GCM',iv:raw.subarray(0,12),additionalData:utf8(label)},key,raw.subarray(12));
  }
  const aes=bytes=>crypto.subtle.importKey('raw',bytes,'AES-GCM',false,['decrypt']);
  const sign=text=>crypto.subtle.sign('HMAC',master,utf8(text));
  const hex=bytes=>Array.from(new Uint8Array(bytes),v=>v.toString(16).padStart(2,'0')).join('');
  async function loadAccess(){
    const response=await fetch('report-access.json',{cache:'no-store'});
    if(!response.ok)throw Error('상담 자료를 불러오지 못했습니다. 잠시 후 다시 시도하세요.');
    const a=await response.json();
    if(!/^[a-f0-9]{16}$/.test(a.version)||a.iterations!==600000||!Array.isArray(a.slots))throw Error('상담 자료 버전을 확인해주세요.');
    return a;
  }
  $('showPw').onclick=()=>{
    const reveal=$('password').type==='password';
    $('password').type=reveal?'text':'password';
    $('showPw').textContent=reveal?'숨기기':'보기';
    $('showPw').setAttribute('aria-pressed',String(reveal));
    $('showPw').setAttribute('aria-label',reveal?'암호 숨기기':'암호 표시');
  };
  $('login').onsubmit=async e=>{
    e.preventDefault();
    const btn=$('login').querySelector('button[type=submit]');
    if(btn.disabled)return;
    btn.disabled=true;$('loginStatus').textContent='상담실을 여는 중입니다…';
    try{
      if(!window.crypto?.subtle||!window.DecompressionStream)throw Error('최신 Chrome, Edge 또는 Safari에서 열어주세요.');
      const a=await loadAccess();
      const base=await crypto.subtle.importKey('raw',utf8($('password').value.trim()),'PBKDF2',false,['deriveKey']);
      const wk=await crypto.subtle.deriveKey({name:'PBKDF2',iterations:a.iterations,salt:from64(a.salt),hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['decrypt']);
      let bytes;
      for(const wrap of a.slots){
        try{bytes=await decrypt(wk,from64(wrap),'placement-key:'+a.version);break;}
        catch(error){if(error.name!=='OperationError')throw error;}
      }
      if(!bytes)throw Error('암호를 확인해주세요. 모의고사 상담용 암호를 입력하세요.');
      master=await crypto.subtle.importKey('raw',bytes,{name:'HMAC',hash:'SHA-256'},false,['sign']);
      new Uint8Array(bytes).fill(0);access=a;
      $('password').value='';$('loginStatus').textContent='';
      $('gate').hidden=true;$('app').hidden=false;$('lock').hidden=false;$('name').focus();
    }catch(err){$('loginStatus').textContent=err.message;$('password').focus();}
    finally{btn.disabled=false;}
  };
  $('lock').onclick=()=>location.reload();
  window.addEventListener('pageshow',e=>{if(e.persisted)location.reload();});
  async function loadFile(id,key,missingOK=false){
    if(!/^[a-f0-9]{64}$/.test(id))throw Error('자료 번호를 확인할 수 없습니다.');
    const response=await fetch('reports/'+access.version+'/'+id+'.bin',{cache:'no-store'});
    if(missingOK&&response.status===404){
      if((await loadAccess()).version!==access.version)throw Error('상담 자료가 갱신됐습니다. 새로고침 후 다시 열어주세요.');
      return null;
    }
    if(!response.ok)throw Error('자료를 불러오지 못했습니다. 다시 조회해주세요.');
    const clear=await decrypt(await aes(key),await response.arrayBuffer(),id);
    return new Response(new Blob([clear]).stream().pipeThrough(new DecompressionStream('gzip'))).json();
  }
  async function loadSupplement(match,file){
    try{
      if(!supplementIndexes.has(file))supplementIndexes.set(file,
        fetch('reports/'+access.version+'/'+file+'.json',{cache:'no-cache'}).then(response=>{
          if(!response.ok)throw Error('기출 자료를 열 수 없습니다.');
          return response.json();
        }).catch(error=>{supplementIndexes.delete(file);throw error;}));
      const encrypted=(await supplementIndexes.get(file))[match.id];
      if(!encrypted)return;
      const clear=await decrypt(await aes(from64(match.key)),from64(encrypted),file+':'+match.id);
      return JSON.parse(new TextDecoder().decode(clear));
    }catch{ return {loadFailed:true}; }
  }
  // Confirm only the metadata absent from the encrypted score rows. Inputs stay in this lookup.
  const practiceForms = new Map();
  const practiceChecks = new Map();
  for (const [id, grid] of Object.entries(PRACTICE_REFERENCE)) {
    const [year, stem] = id.split('|'), school = stem.split('_')[0];
    const key = year + '|' + school;
    if (!practiceForms.has(key)) practiceForms.set(key, []);
    practiceForms.get(key).push({stem, max:grid[0][4]});
  }
  function practiceInputs(data, school) {
    if (!window.BupyeongPractice.bupyeong(data?.branch)) return [];
    const candidates = (data.pastScores || []).flatMap(([year,name,subject,score,max]) => {
      if (subject !== '영어' || (school && name !== school) ||
          !Number.isFinite(score) || !Number.isFinite(max) || max<=0 || score<0 || score>max) return [];
      const id=year+'|'+name, forms=(practiceForms.get(id)||[]).filter(f=>f.max===max);
      return forms.length ? [{id,year,school:name,score,max,forms}] : [];
    });
    const count=new Map();
    for(const r of candidates) count.set(r.id,(count.get(r.id)||0)+1);
    return candidates.filter(r=>count.get(r.id)===1);
  }
  function practiceMock(data) {
    const records=(data?.history||[]).flatMap(([rawDate,kind,subject,,score])=>{
      const m=String(rawDate??'').match(/^(20\d{2})[.-]\s?(\d{1,2})[.-]\s?(\d{1,2})\.?$/);
      if (!m || subject!=='영어' || !/^전국(?:\s|$|_)|^전국모의고사/.test(String(kind??'')) ||
          score==null || !/^\d+(?:\.\d+)?$/.test(String(score))) return [];
      const value=Number(score);
      if(value<0||value>100)return [];
      return [{label:m[1]+'-'+m[2].padStart(2,'0')+'-'+m[3].padStart(2,'0')+' 전국 모의 영어',normalized:{value}}];
    });
    return records.length ? {val:records[0].normalized.value,exam_series:'전국 모의고사 영어',records} : null;
  }
  function practiceResults(data) {
    const mock=practiceMock(data);
    if(!mock)return new Map();
    const attempts=practiceInputs(data).flatMap(r=>{
      const c=practiceChecks.get(r.id);
      return c?.confirmed && c.date && r.forms.some(f=>f.stem===c.stem)
        ? [{...r,branch:data.branch,stem:c.stem,date:c.date}] : [];
    });
    return window.BupyeongPractice.review({branch:data.branch,attempts,mock,reference:PRACTICE_REFERENCE});
  }
  function showPractice(data,school,marks) {
    const host=$('schoolPractice');
    host.replaceChildren();
    const rows=school ? practiceInputs(data,school) : [];
    host.hidden=rows.length<2||!practiceMock(data);
    if(host.hidden)return;
    const details=el('details'), summary=el('summary','백분위 대비 기출 점검');
    const flagged=marks.get(school);
    details.open=!!flagged||host.dataset.openSchool===school;
    details.ontoggle=()=>{if(details.isConnected)host.dataset.openSchool=details.open?school:'';};
    details.append(summary,el('p','기출 원본에서 시험지 형과 최초 응시일을 확인하면 해당 날짜 직전 60일 안의 전국 모의 영어 성적을 불러와 비교합니다.'));
    const today=new Date(Date.now()+9*3600000).toISOString().slice(0,10);
    for (const r of rows) {
      const saved=practiceChecks.get(r.id) || {};
      const group=el('fieldset'), form=el('select'), date=el('input');
      const label=(text,input)=>{const node=el('label',text+' ');node.append(input);return node;};
      group.append(el('legend',r.year+'학년도 · '+scoreText(r.score,r.max)));
      form.append(new Option('시험지 선택',''),...r.forms.map(f=>new Option(f.stem.split('_').slice(1).join(' '),f.stem)));
      form.value=saved.stem||'';
      date.type='date';date.max=today;date.value=saved.date||'';
      const checked=el('input');checked.type='checkbox';checked.checked=!!saved.confirmed;
      function update(){
        const valid=!!form.value&&!!date.value&&date.value<=today;
        checked.disabled=!valid;
        if(!valid)checked.checked=false;
        practiceChecks.set(r.id,{stem:form.value,date:date.value,confirmed:valid&&checked.checked});
      }
      checked.disabled=!form.value||!date.value;
      form.onchange=date.onchange=()=>{
        const prior=checked.checked;
        checked.checked=false;update();
        if(prior){host.dataset.openSchool=school;renderSchools();}
      };
      checked.onchange=()=>{
        update();host.dataset.openSchool=school;renderSchools();
        const controls=$('schoolPractice').querySelectorAll('input[type=checkbox]');
        controls[rows.indexOf(r)]?.focus();
      };
      group.append(label('시험지',form),label('최초 응시일',date),label('시험지·최초 응시 확인',checked));
      details.append(group);
    }
    if(flagged){
      const list=el('ul');
      for(const r of flagged)list.append(el('li',r.year+'학년도 · 모의 백분위 '+r.percentile.toFixed(1)+
        ' · 실제 '+r.score.toFixed(1)+'점 / 예상 '+r.expected.toFixed(1)+'점 · '+r.gap.toFixed(1)+
        '점 낮음 · 과거 오차 폭 '+r.error.toFixed(1)+'점'));
      details.append(el('p','예상보다 크게 낮은 기출 '+flagged.length+'회'),list,
        el('p','예상 점수는 과거 OMR 저장일로 검증한 참고값입니다. 시험지의 미응답 위치와 반복 오답을 먼저 확인하세요.'));
    }
    host.append(details);
  }

  function resetReport(){
    practiceChecks.clear();$('schoolPractice').hidden=true;$('schoolPractice').replaceChildren();$('schoolPractice').dataset.openSchool='';
    window.applicationRecords.select(null);
    if(strategyDialog.open)strategyDialog.close();
    strategyDocument=null;reportCatalog=null;
    $('strategyTools').hidden=true;
    $('strategyDocument').replaceChildren();
    report=null;selected=null;$('report').hidden=true;
    analysisRow=null;$('schoolAnalysis').hidden=true;
    for(const id of ['analysisTitle','analysisUnit','radarCard','percentileCard','radarFocus'])$(id).replaceChildren();
    for(const id of ['student','branch','english','math','school','schoolBand','count','bands','rows','schools','exams','choices','status'])$(id).replaceChildren();
    $('department').value='';$('history').open=false;
    $('percentileBasis').open=false;$('basisRows').replaceChildren();$('basisNote').textContent='';
    $('pastScores').open=false;$('pastScores').hidden=true;$('pastScoreRows').replaceChildren();
    $('schoolPastScores').hidden=true;$('schoolPastScores').textContent='';
    $('archive').open=false;$('archive').hidden=true;$('archiveRows').replaceChildren();
    $('archiveQuery').value='';$('archiveSource').value='raw';$('archiveTrack').value='전체';
  }
  let historical, historicalLoad;
  const floors=floorPanels(el,()=>Promise.all([sign('school-low-20261211:path'),sign('school-low-20261211:key')])
    .then(([id,key])=>loadFile(hex(id),key)));
  const schoolBase=s=>s.split('(')[0].trim();
  let sharedLoad;
  function loadSharedBands(){
    return sharedLoad??=Promise.all([sign('shared-bands-20261217-kw2:path'),sign('shared-bands-20261217-kw2:key')])
      .then(([id,key])=>loadFile(hex(id),key)).catch(()=>{sharedLoad=null;return null;});
  }
  let recentData, recentLoad;
  async function recentAdmissions(){
    if(recentData)return recentData;
    recentLoad??=Promise.all([sign('recent-omr-20261217:path'),sign('recent-omr-20261217:key')])
      .then(([id,key])=>loadFile(hex(id),key)).catch(error=>{recentLoad=null;throw error;});
    recentData=await recentLoad;
    return recentData;
  }
  function recentText(item){
    const [,,,year,track,,count,subjects]=item;
    const scores=subjects.map(([name,n,value])=>name+' '+value.toFixed(1)+(count>1?' ('+n+'건)':'')).join(' · ');
    return year+'학년도 · '+(track?track+'편입':'전형 미확인')+' · 합격 '+count+'건　'+scores;
  }
  function recentArchive(school,track,matchesName){
    const rows=$('archiveRows'),count=$('archiveCount');
    rows.replaceChildren();
    if(!recentData){count.textContent='최근 합격 자료를 불러오지 못했습니다. 다시 열어 주세요.';return;}
    const found=recentData.filter(([s,,d,,t])=>s===school&&(track==='전체'||track===t)&&matchesName(d));
    const total=found.reduce((n,r)=>n+r[6],0),confirmed=found.reduce((n,r)=>n+(r[4]?r[6]:0),0);
    count.textContent='합격 '+total+'건 · 전형 확인 '+confirmed+'건 · 전형 미확인 '+(total-confirmed)+'건';
    rows.append(el('p','최근 응시한 최대 3개월의 모의고사 백분위 중앙값입니다. 같은 학과·연도·전형에 여러 명이 있으면 그 중앙값을 표시합니다. 전형 미확인 건은 전체에서만 볼 수 있습니다. 기본 판정에는 반영되지 않습니다.'));
    const groups=new Map();
    for(const entry of found){
      const [,campus,name]=entry;
      const label=[name,campus].filter(Boolean).join(' · ');
      if(!groups.has(label))groups.set(label,[]);
      groups.get(label).push(entry);
    }
    for(const [label,list] of [...groups].sort(([a],[b])=>a.localeCompare(b,'ko'))){
      const block=el('details',null,'recentOutcome');
      block.open=groups.size<=4;
      block.append(el('summary',label+'　'+list.reduce((n,r)=>n+r[6],0)+'건'));
      for(const entry of list.sort((a,b)=>b[3]-a[3]))block.append(el('p',recentText(entry)));
      rows.append(block);
    }
  }
  async function recentForUnit(host,school,row){
    if(!row.admission.eligible)return;
    const active=report;
    let records;
    try{records=await recentAdmissions();}catch{return;}
    if(active!==report||!host.isConnected)return;
    const matched=records.filter(([s,,,,track,target])=>target&&track&&s===schoolBase(school.school)&&
      track===row[3]&&target[0]===row.admission.currentCampus&&target[1]===row[0]);
    if(!matched.length)return;
    const box=el('div',null,'evidenceSource recentOutcome');
    box.append(el('b','최근 합격자 모의 백분위'));
    for(const item of matched)box.append(el('p',recentText(item)));
    box.append(el('small','합격통지서와 모의고사를 대조한 참고 기록입니다. 기본 판정에는 포함하지 않습니다.'));
    host.append(box);
  }
  function archiveRows(){
    if(!report||!historical||!$('archive').open)return;
    const {registry,links}=historical, school=$('archiveSchool').value, track=$('archiveTrack').value;
    const linked=$('archiveSource').value==='links', matchesName=departmentMatcher($('archiveQuery').value);
    if($('archiveSource').value==='recent')return recentArchive(school,track,matchesName);
    const frag=document.createDocumentFragment();
    let count=0;
    for(const [i,r] of (linked?links:registry).entries()){
      const [s,c,t,name,data]=linked?r:[r[0],'',r[1],r[2],r[3]];
      if(schoolBase(s)!==school||(track!=='전체'&&track!==t))continue;
      const names=linked?Object.values(data).flatMap(d=>Array.isArray(d[1])?d[1].map(id=>registry[id]?.[2]).filter(Boolean):[]):[];
      if(![name,...names].some(matchesName))continue;
      const block=el('details'), title=el('summary');
      title.textContent=[name,c||s.match(/\((.*)\)$/)?.[1],t+'편입'].filter(Boolean).join(' · ');
      block.append(title);
      if(linked&&!Object.keys(data).length){
        const source=registry.filter(([raw,type,n])=>schoolBase(raw)===school&&type===t&&normalize(n)===normalize(name.replace(/[*★Ⓜ❖]+$/u,'')));
        const counts=['영어','수학'].map(sub=>sub+' '+source.reduce((sum,r)=>sum+(r[3][sub]?.n||0),0)+'건');
        block.append(el('p','원장에서 같은 대학·전형·학과명으로 찾은 기록은 '+counts.join(', ')+'입니다. 이 모집단위와 연결할 표본 또는 캠퍼스 근거가 부족해 과목별 구간을 산출하지 않았습니다.'));
      }
      for(const [subject,d] of Object.entries(data)){
        const bounds=linked?d.slice(2):Number.isFinite(d.q1)?[d.q1,d.q3]:null;
        const evidence=historicalModel.assessHistoricalLink({school:s,campus:c,track:t,subject,
          ids:linked?d[1]:[i],registry,range:bounds});
        const years=[...new Set(evidence.sources.flatMap(src=>Object.keys(src.years)))].sort();
        const stored={'0':'도전','1':'적정','2':'안정'}[report.archiveBands?.[subject]?.[(linked?registry.length:0)+i]];
        const metric=report.metrics?.[subject==='영어'?0:1];
        const validMetric=metric!==null&&metric!==undefined&&metric!==''&&metric!=='—'&&Number.isFinite(Number(metric));
        const tolerance=typeof metric==='string'?.5*10**-(metric.split('.')[1]?.length||0)+1e-8:1e-8;
        const consistent=!bounds||!validMetric?false:stored==='도전'?Number(metric)<=bounds[0]+tolerance:
          stored==='안정'?Number(metric)>=bounds[1]-tolerance:stored==='적정'&&Number(metric)>=bounds[0]-tolerance&&Number(metric)<=bounds[1]+tolerance;
        const verdict=evidence.usable&&evidence.count>=3&&consistent?stored:null;
        const line=el('p',null,'archiveAssessment');
        line.append(el('b',subject+' · '+(verdict?'과거 과목 기준 '+verdict:'현재 판정 보류')),document.createTextNode('　'+
          [evidence.count+'건',years.length?years[0]+(years[0]===years.at(-1)?'':'~'+years.at(-1))+'학년도':'연도 미기재',
           verdict?'합격자 구간 '+bounds.join('~'):'연결·표본 확인 필요',validMetric?'학생 '+metric:'학생 성적 미입력'].join(' · ')));
        block.append(line);
        if(!verdict)block.append(el('p',evidence.issues.length?evidence.issues.join(' '):evidence.count<3?'표본이 3건 미만입니다.':'학생 백분위와 원장 판정을 확인해야 합니다.','evidenceWarning'));
        if(linked)block.append(el('p','연결 방식 · '+d[0]));
        const provenance=el('ul',null,'archiveSources');
        for(const src of evidence.sources)provenance.append(el('li',[
          src.school,src.campus||'캠퍼스 미기재',src.track+'편입',src.department,src.subject,
          Number.isInteger(src.n)?src.n+'건':'건수 미기재',Object.entries(src.years).map(([year,n])=>year+'년 '+n+'건').join(', ')
        ].join(' · ')));
        block.append(provenance);
        if(verdict&&linked&&(d[0].endsWith('계열 추정')||d[0].endsWith('유사 전공 추정')))
          block.append(el('p','비교 학과별 합격자 중간 50% 구간의 하한·상한 중앙값입니다. 해당 학과의 직접 합격선이 아닙니다.'));

      }
      frag.append(block);count++;
    }
    $('archiveCount').textContent=count+'개 학과·전형'+(linked?' · 2026학년도 명칭 기준':' · 원장 표기 기준');
    $('archiveRows').replaceChildren(floors.archive(school,track,matchesName),frag);
  }
  $('archive').ontoggle=async()=>{
    if(!$('archive').open||!report)return;
    const active=report;
    try{
      historicalLoad??=Promise.all([sign('historical:path'),sign('historical:key')]).then(([id,key])=>loadFile(hex(id),key));
      [historical]=await Promise.all([historicalLoad,recentAdmissions().catch(()=>null)]);
      if(report!==active||!$('archive').open)return;
      const schools=[...new Set([...historical.registry.map(r=>schoolBase(r[0])),...(recentData||[]).map(r=>r[0])])].sort((a,b)=>a.localeCompare(b,'ko'));
      const initial=report.schools[selected]?.school;
      $('archiveSchool').replaceChildren(...schools.map(s=>new Option(s,s)));
      if(schools.includes(initial))$('archiveSchool').value=initial;
      archiveRows();
    }catch{historicalLoad=null;$('archiveCount').textContent='자료를 불러오지 못했습니다. 닫았다 다시 열어주세요.';}
  };
  for(const id of ['archiveSchool','archiveSource','archiveTrack'])$(id).onchange=archiveRows;
  $('archiveQuery').oninput=archiveRows;
  let quotaBasis;
  function loadQuotaBasis(){
    if(!quotaBasis){
      quotaBasis=Promise.all([sign('quota-basis:path'),sign('quota-basis:key')])
        .then(([id,key])=>loadFile(hex(id),key)).catch(error=>{quotaBasis=null;throw error;});
    }
    return quotaBasis;
  }
  function renderCriteria(root,row){
    const charts=row[8];
    if(row.admission&&!row.admission.eligible){root.append(el('p','현재 지원 판정에 반영하지 않는 과거 비교 자료입니다.','criteriaNote'));return;}
    if(!charts?.length){
      if(row[4]==='판정 자료 없음'){
        const section=el('section',null,'criteria');
        section.append(el('h3','판정 기준'),el('p','최근 백분위　영어 '+(report.metrics?.[0]??'—')+' · 수학 '+(report.metrics?.[1]??'—')),
          el('p','학생의 성적과 학과 비교 구간이 함께 확보된 과목으로 판정합니다. 이 모집단위는 판정에 필요한 자료가 부족합니다.','criteriaNote'));
        root.append(section);
      }
      return;
    }
    const combined=charts[0], legacyWeights=/^영어 (\d+)% · 수학 (\d+)%$/.exec(combined.subject);
    const share=Number.isFinite(row[15])?row[15]:legacyWeights?Number(legacyWeights[1]):null;
    const mixed=share!==null&&share>0&&share<100;
    const separate=charts.some(p=>p.subject==='영어')&&charts.some(p=>p.subject==='수학');
    const only=combined.subject;
    const section=el('section',null,'criteria'),table=el('table');
    section.append(el('h3','판정 기준'));
    let rule;
    if(mixed)rule='영어 '+share+'%와 수학 '+(100-share)+'%를 학생 성적과 비교 구간에 적용합니다. 반올림 전 과목값으로 계산한 최근 가중 백분위는 '+combined.value.toFixed(1)+'입니다.';
    else if(separate)rule='과목별 기준을 적용하는 학과입니다. 영어와 수학을 각각 비교한 뒤 두 판정 중 낮은 쪽을 적용합니다.';
    else if(['영어','수학'].includes(row.admission?.exam))rule='2027학년도 필기 과목인 '+only+' 백분위만 학과 비교 구간에 대조합니다.';
    else if(row[6]?.includes('만 비교'))rule='두 과목 중 비교 자료가 갖춰진 '+only+' 백분위로 추정한 결과입니다.';
    else if(share===null&&row[1]==='자연'&&only==='영어')
      rule='수학 성적과 학과의 수학 비교 구간이 모두 있어야 수학을 반영합니다. 이번 판정은 영어 백분위를 사용합니다.';
    else rule='이 학과는 '+only+' 백분위를 비교 구간에 대조해 판정했습니다.';
    section.append(el('p',rule));
    table.setAttribute('aria-label','과목별 백분위와 기본 판정 반영 기준');
    const head=table.createTHead().insertRow(),body=table.createTBody();
    for(const label of ['과목','최근 백분위','상위 3회 평균','기본 판정 반영']){
      const th=el('th',label);th.scope='col';head.append(th);
    }
    for(const [i,subject] of ['영어','수학'].entries()){
      const tr=body.insertRow(),th=el('th',subject);th.scope='row';tr.append(th);
      const recent=report.metrics?.[i],peak=report.subjectPeaks?.[subject];
      tr.insertCell().textContent=recent!=null&&recent!==''&&Number.isFinite(Number(recent))?recent:'자료 없음';
      tr.insertCell().textContent=Number.isFinite(peak)?peak.toFixed(1):report.subjectPeaks?'3회 미만':'자료 없음';
      const chart=charts.find(p=>p.subject===subject);
      let applied='미반영';
      if(share!==null){
        const weight=i===0?share:100-share;
        if(weight>0)applied=weight+'%';
      }else if(chart){
        applied=separate?(chart.value<chart.low?'도전':chart.value>chart.high?'안정':'적정'):'반영';
      }
      tr.insertCell().textContent=applied;
    }
    section.append(table);
    section.append(el('p',(mixed?'가중':'최근')+' 백분위가 구간 하한보다 낮으면 도전, 구간 안이면 적정, 상한보다 높으면 안정입니다.','criteriaNote'));
    const peakNote=mixed&&Number.isFinite(combined.reference)?
      '참고 그래프에는 영어 상위 3회 평균과 수학 최근 백분위를 반영합니다.':
      '상위 3회 평균은 잘 본 회차의 성적을 살펴보는 참고값입니다.';
    section.append(el('p',peakNote,'criteriaNote'));
    root.append(section);
  }
  function renderComparison(root,row){
    renderCriteria(root,row);
    const formatBound=n=>String(Number(n.toFixed(4)));
    for(const item of Array.isArray(row[8])?row[8]:[]){
      if(!item||typeof item.subject!=='string')continue;
      const {subject,low,high,value,reference}=item;
      const hasRef=Number.isFinite(reference), weighted=subject.includes('%');
      const points=[low,high,value,...(hasRef?[reference]:[])];
      if(!points.every(n=>Number.isFinite(n)&&n>=-1e-9&&n<=100+1e-9)||high<low)continue;
      const section=el('section',null,'comparison');
      const title=el('div',null,'comparisonTitle');
      const legend=row[6]?'추정 비교 구간':weighted?'가중 비교 구간':'과거 합격자 기준 구간';
      title.append(el('h3',subject+' 백분위'),el('span',legend+'　'+formatBound(low)+'–'+formatBound(high),'rangeLegend'));
      const chart=el('div',null,'rangeChart');
      const labels=el('div',null,'rangeLabels'), plot=el('div',null,'rangePlot');
      const min=Math.min(...points),max=Math.max(...points),pad=Math.max(3,(max-min)*.4);
      const step=max-min>38?10:max-min<8?2:5;
      const start=Math.max(0,Math.floor((min-pad)/step)*step),end=Math.min(100,Math.ceil((max+pad)/step)*step);
      const at=n=>100*(n-start)/(end-start)+'%';
      const zone=el('div',null,'rangeZone');
      zone.style.left=at(low);zone.style.width=(high-low)*100/(end-start)+'%';plot.append(zone);
      if((high-low)/(end-start)>.2){
        for(const limit of [low,high]){
          const bound=el('span',formatBound(limit),'rangeBound');bound.style.left=at(limit);
          bound.setAttribute('aria-hidden','true');plot.append(bound);
        }
      }
      function addPoint(label,sub,n,ref){
        const caption=el('div',ref?'참고':row.admission&&!row.admission.eligible?'과거 비교값':'기본 판정');
        if(ref && weighted)caption.append(el('small',sub));
        labels.append(caption);
        const rail=el('div',null,'rangeRail');
        const mark=el('span',null,'rangeMark'+(ref?' reference':''));
        if(!ref&&n<low-1e-9)mark.classList.add('belowRange');
        mark.style.left=at(n);
        mark.title=ref?(weighted?'영어 상위 3회 평균과 최근 수학 성적에 이 학과의 반영 비율을 적용한 참고값입니다.':subject+' 백분위가 가장 높았던 세 시험의 평균입니다.'):
          '최근 응시한 최대 세 달의 월별 대표 성적으로 계산한 기본 판정 백분위입니다.';
        const pointText=el('span',null,'pointText');
        if(n>(start+end)/2 || (!ref && n<low && (n-start)/(end-start)>.2))pointText.classList.add('leftValue');
        pointText.append(el('b',n.toFixed(1)),el('small',label));
        mark.append(pointText);rail.append(mark);plot.append(rail);
      }
      addPoint('최근 성적','기본 판정에 반영',value,false);
      if(hasRef)addPoint(weighted?'영어 상위 3회 반영':'상위 3회 평균',weighted?'수학은 최근 성적':'참고 성적',reference,true);
      const axis=el('div',null,'rangeAxis');
      for(let i=start;i<=end;i+=step){const tick=el('span',String(i));tick.style.left=at(i);axis.append(tick);}
      plot.append(axis);chart.append(labels,plot);
      const explain=(label,n)=>{
        const delta=n-low, dist=Math.abs(delta);
        if(n>high+1e-9)return label+'은 구간 상한보다 '+((n-high)<.01?'0.01 미만':formatBound(Number((n-high).toFixed(2))))+' 높습니다.';
        if(dist<1e-9)return label+'은 구간 하한에 닿았습니다.';
        const diff=dist<.05?'0.1 미만':dist.toFixed(1);
        return label+'은 구간 하한보다 '+diff+(delta<0?' 낮습니다.':' 높아 구간 안에 있습니다.');
      };
      section.append(title,chart,el('p',[explain('최근 성적',value),...(hasRef?[explain(weighted?'영어 상위 3회 반영값':'상위 3회 평균',reference)]:[])].join(' '),'rangeNote'));
      root.append(section);
    }
  }
  async function showDepartmentTrend(currentLine,school,department,track){
    if(school!=='가천대학교')return;
    try{
      const {gachonTrend,currentName,seatText}=await import('./quotas/trend.js');
      const {names,after}=await gachonTrend();
      const current=currentName(department.trim()),pair=names.get(current);
      const col=after.headers.indexOf(track.replace(/\s/g,'').replace(/편입(?:학)?$/,''))+1;
      if(!pair||!col||!currentLine.isConnected)return;
      const cells=['before','after'].map((year,i)=>{
        const n=pair[year]?.[col],text=n!=null?n+'명':seatText(pair,year,col);
        const cell=el('span',null,'seatCell');
        cell.append(el('small',(2026+i)+'학년도'),el(i?'strong':'span',text));
        if(pair.oldName)cell.append(el('small',i?current:pair.oldName));
        return cell;
      });
      currentLine.className='seatTrend';
      currentLine.replaceChildren(cells[0],el('span','→','seatArrow'),cells[1]);
      const prev=pair.before?.[col],next=pair.after?.[col];
      if(pair.reorganized)currentLine.append(el('small','모집단위 개편','seatChange'));
      else if(Number.isFinite(prev)&&Number.isFinite(next)){
        const delta=next-prev;
        currentLine.append(el('small',delta===0?'전년과 동일':Math.abs(delta)+'명 '+(delta>0?'증가':'감소'),'seatChange'));
      }
    }catch{ /* The current count and the guide link remain available. */ }
  }
  async function renderQuotaBasis(root,school,row){
    const [department,,,track]=row;
    const unit=row[9];
    const currentLine=el('p',admissionText(row.admission));
    const heading=el('div',null,'seatHeading'),source=el('a','모집요강 보기 ↗');
    source.href='quotas/?school='+encodeURIComponent(row.admission.guideSlug==='dku-che'?'단국대학교(천안)':school.school);source.target='_blank';source.rel='noopener';
    heading.append(el('h3','2027 모집인원'),source);root.replaceChildren(heading,currentLine);
    const entry=row.admission.entries.find(e=>e.limit);
    if(entry){
      currentLine.replaceChildren(el('strong',entry.selection+' · '+(entry.pool||'공동 인원 확인 필요')),el('span',entry.limit));
      currentLine.className='selectionQuota';
      root.append(el('small','최대 인원은 선발 상한입니다. 실제 인원은 이보다 적거나 0명일 수 있습니다.'));
    }
    const prior=pastSelection(reportCatalog.history,school.school,row.admission.currentCampus,track,row.admission.entries[0]?.unit||department);
    if(prior.length){
      const years=el('div',null,'selectionYears');
      prior.forEach((label,i)=>{
        if(!label)return;
        const item=el('span');item.append(el('b',(2025+i)+'학년도 '),document.createTextNode(label));years.append(item);
      });
      if(prior.some(label=>label?.includes('추정')))years.append(el('small','공동 추정은 지원자 수 합계와 공시 경쟁률이 일치한 경우입니다.'));
      root.append(years);
    }
    if(row.admission.status==='offered'){const trend=el('div');root.append(trend);void showDepartmentTrend(trend,school.school,department,track);}
    if(!row[7])return;
    const historic=el('div','과거 모집인원을 불러오는 중입니다…');
    root.append(historic);
    try{
      const units=await loadQuotaBasis();
      if(!historic.isConnected)return;
      const [indices,mask]=row[7];
      const cohorts=indices.map(i=>{
        const [key,entries]=units[i];
        const [,type,name]=key.split('|');
        return {name,type,entries:entries.filter(([, , ,e,m])=>((mask&1)&&e)||((mask&2)&&m))};
      });
      const entries=cohorts.flatMap(c=>c.entries);
      const counts=entries.map(r=>r[2]).filter(n=>n!=null);
      const overview='과거 합격 자료 '+entries.length+'건 중 모집인원 기록 '+counts.length+'건';
      const detail=el('details');detail.append(el('summary','연도별 모집인원과 합격자 기록'));
      historic.replaceChildren(el('p',overview),detail);
      if(row[10]?.length){
        const totals=[...(mask&1?['영어 '+entries.reduce((n,r)=>n+(r[3]||0),0)+'건']:[]),...(mask&2?['수학 '+entries.reduce((n,r)=>n+(r[4]||0),0)+'건']:[])];
        historic.prepend(el('p','개편 전 합격 기록 · '+row[10].join(' + ')+' · '+totals.join(' / ')));
      }
      if(cohorts.length>1)detail.append(el('p','개편 전 명칭별 이력입니다. 기록 수는 과목별이며 모집인원은 당시 자료에 적힌 값입니다.'));
      for(const {name,type,entries} of cohorts){
        const table=el('table'), header=el('tr'), tbody=el('tbody');
        table.append(el('caption',name+' · '+type+'편입'));
        const headings=['학년도','모집인원',...(mask&1?['영어 기록']:[]),...(mask&2?['수학 기록']:[])];
        header.append(...headings.map(h=>{const th=el('th',h);th.scope='col';return th;}));
        const thead=el('thead');thead.append(header);table.append(thead,tbody);
        for(const [year,campus,seats,english,math,source] of entries){
          const tr=el('tr'), count=el('td');
          const raw=seats==null?'확인 필요':seats+'명';
          const yearText=pastSelection(reportCatalog.history,school.school,campus||row.admission.currentCampus,type,name)[Number(year)-2025];
          const value=yearText||raw+(seats==null?'':' · 선발 방식 미확인');
          if(source){const a=el('a',value);a.href=source;a.target='_blank';a.rel='noopener';count.append(a);}
          else count.textContent=value;
          tr.append(el('td',year+(/\([^)]+\)$/.exec(campus)?.[0]||'')),count);
          if(mask&1)tr.append(el('td',english+'건'));
          if(mask&2)tr.append(el('td',math+'건'));
          tbody.append(tr);
        }
        detail.append(table);
      }
      const other=(unit?.sources||[]).filter(n=>!cohorts.some(c=>c.name===n));
      const related=units.filter(([k])=>other.some(n=>k===[school.school,track,n].join('|')));
      if(related.length){
        detail.append(el('p','함께 연결된 과거 모집단위입니다. 다음 성적은 위 판정 표본에 합산하지 않았습니다.'));
        for(const [k,rs] of related){
          const source=el('details');
          source.append(el('summary',k.split('|')[2]+' · '+[...new Set(rs.map(r=>r[0]))].sort().join('·')+'학년도'));
          for(const [y,c,seats,en,ma,url] of rs){
            const line=el('p',y+'학년도 '+c+' · '+(seats==null?'모집인원 미확인':'모집 '+seats+'명 · 선발 방식 미확인')+' · 영어 '+(en||0)+'건 / 수학 '+(ma||0)+'건');
            if(url){const a=el('a',' 모집 근거 ↗');a.href=url;a.target='_blank';a.rel='noopener';line.append(a);}
            source.append(line);
          }
          detail.append(source);
        }
      }
      detail.append(el('p','합격자 기록은 비교 구간에 쓰인 과목별 모의고사 기록 수입니다. 모집인원은 상담 시 참고할 수 있으며 판정 구간은 성적 자료로 계산합니다.'));
    }catch{
      if(historic.isConnected)historic.textContent='과거 모집인원을 불러오지 못했습니다. 학과를 다시 열어주세요.';
    }
  }
  function renderBasis(data){
    $('percentileBasis').hidden=!data.basis;
    if(!data.basis)return;
    $('basisNote').textContent=data.basis.note+' 백분위는 소수 첫째 자리까지 표시합니다.';
    $('basisRows').replaceChildren(...['영어','수학'].map((subject,i)=>{
      const group=el('section'), months=data.basis[subject];
      group.append(el('h3',subject+' 백분위 '+data.metrics[i]));
      if(!months.length){group.append(el('p','반영 조건을 충족한 시험이 없습니다.'));return group;}
      const list=el('ul');
      for(const m of months){
        const exams=m.exams.map(([d,kind,p])=>Number(d.slice(2,4))+'/'+Number(d.slice(4))+' '+kind+' '+p.toFixed(1)).join(' · ');
        list.append(el('li','20'+m.month.slice(0,2)+'년 '+Number(m.month.slice(2))+'월 대표값 '+m.value.toFixed(1)+' ('+exams+')'));
      }
      const method=['이 달의 대표값','두 달 대표값의 평균','세 달 대표값 중 가운데 값'][months.length-1];
      group.append(list,el('p',method+'을 적용한 상담 백분위는 '+data.metrics[i]+'입니다.'));
      return group;
    }));
  }
  const scoreText=(score,max)=>score.toLocaleString('ko-KR',{maximumFractionDigits:4})+'점'+
    (max==null?' (만점 미확인)':' / '+max.toLocaleString('ko-KR',{maximumFractionDigits:4})+'점');
  function renderPastScores(rows){
    $('pastScores').open=false;
    $('pastScores').hidden=!rows.length;
    $('pastScoreSummary').textContent='기출 OMR 성적 '+rows.length+'건';
    $('pastScoreRows').replaceChildren(...rows.map(([year,school,subject,score,max])=>{
      const tr=el('tr');
      tr.append(...[year+'학년도',school,subject,scoreText(score,max)].map(value=>el('td',value)));
      return tr;
    }));
  }
  function renderExamHistory(rows){
    $('history').open=false;
    $('history').hidden=!rows.length;
    $('exams').replaceChildren(...rows.map(row=>{
      const tr=el('tr');
      tr.append(...row.slice(0,7).map(v=>el('td',v)));
      return tr;
    }));
  }
  async function choose(match,token,{refresh=false}={}){
    if(access.examRadar&&!radarProfiles)radarProfiles=Promise.all([sign('radar-profiles:path'),sign('radar-profiles:key')])
      .then(([id,key])=>loadFile(hex(id),key)).catch(()=>{radarProfiles=null;return false;});
    const [original,model,catalogModule,historyModule,examFit,pastScores,radar,profiles,strategy]=await Promise.all([
      loadFile(match.id,from64(match.key)),import('./report-units.js?v=20261224-exam'),
      import('./admission-catalog.js?v=20261224-exam'),import('./history-evidence.js?v=20261201-integrity-1'),
      !access.examRadar&&access.examFit&&loadSupplement(match,'exam-fit'),access.pastScores&&loadSupplement(match,'past-scores'),
      access.examRadar&&loadSupplement(match,'exam-radar'),radarProfiles,
      access.counselingStrategy&&loadSupplement(match,'counseling-strategy')
    ]);
    if(token!==serial)return;
    $('status').textContent='올해 모집 여부와 판정 근거를 확인하고 있습니다…';
    const [catalog,history,bands]=await Promise.all([
      catalogModule.loadAdmissionCatalog(original.schools,{refresh,includeAll:true}),
      fetch('./quotas/selection-history.json?v=20261217-pools',{signal:AbortSignal.timeout(6000)})
        .then(res=>res.ok?res.json():null).catch(()=>null),
      loadSharedBands()
    ]);
    catalog.history=history;
    catalog.sharedBands=bands;
    if(token!==serial)return;
    reportModel=model;historicalModel=historyModule;currentMatch=match;reportCatalog=catalog;
    if(access.examRadar)original.examFit=radar?.fitFields?{attempts:radar.attempts,fields:radar.fitFields}:undefined;
    else original.examFit??=examFit?.loadFailed?undefined:examFit||undefined;
    original.pastScores=Array.isArray(pastScores)?pastScores:[];
    const data=model.prepareReport(original,catalog);
    data.radar=radar?.loadFailed?false:radar;data.profiles=profiles;
    data.supplementWarnings=[...(examFit?.loadFailed?['기출 궁합 자료']:[]),...(pastScores?.loadFailed?['기출 OMR 성적']:[])];
    if(radar?.loadFailed||profiles===false)data.supplementWarnings.push('기출 영역 분석');
    if(strategy?.loadFailed)data.supplementWarnings.push('지원 전략 문서');
    if(strategy&&typeof strategy.summary==='string'&&['first','reach','overlap','checks'].every(key=>Array.isArray(strategy[key]))){
      strategyDocument=strategy;
      $('strategyTools').hidden=false;
    }
    for(const school of data.schools)for(const row of school.rows)
      if(row.admission.eligible&&row[4]==='도전')challengeGaps.set(row,model.schoolCutoffDistance([row]));
    $('scopeSchool').value='';
    report=data;$('choices').replaceChildren();$('status').textContent='';
    $('student').textContent=data.name;$('branch').textContent=data.branch+' · '+data.asof.replaceAll('-','.')+' 기준';
    [$('english').textContent,$('math').textContent]=data.metrics;
    renderBasis(data);renderPastScores(data.pastScores);renderIntegrity(data);
    $('archive').hidden=!(access.historical&&data.archiveBands);
    $('field').value=$('track').value=band='전체';
    renderExamHistory(data.history);
    const studentId=match.studentId || (access.version==='6653734d48f11192'?match.id:null);
    window.applicationRecords.select(studentId,data.schools);
    $('report').hidden=false;renderSchools();
  }
  function renderIntegrity(data){
    const {ready,provisional=0,review,guideOnly,closed,duplicates,guideErrors}=data.integrity;
    $('integrityCounts').replaceChildren(...[
      ['모집 확인',ready,'ready'],['모집표 미연결',provisional,'provisional'],['확인 필요',review,'review'],['학과 성적 없음',guideOnly,'guideOnly'],['미선발',closed,'closed']
    ].filter(([,n,kind])=>n||!['provisional','guideOnly'].includes(kind)).map(([label,n,kind])=>{const chip=el('span',null,'integrityCount '+kind);chip.append(el('b',String(n)),el('span',label));return chip;}));
    $('integrityNote').textContent='미선발·확인 필요·학과 성적 없음 항목은 학교 판정에서 제외합니다.'+
      (provisional?' 2027 모집표가 아직 연결되지 않은 대학은 과거 합격 구간 기준 참고 판정이며, 모집 여부는 모집요강으로 확인해 주세요.':'')+
      (duplicates?' 같은 모집단위 '+duplicates+'건을 중복 없이 정리했습니다.':'');
    const warnings=[...(guideErrors.length?['일부 대학 모집표를 불러오지 못해 해당 판정을 보류했습니다.']:[]),
      ...(data.supplementWarnings.length?[data.supplementWarnings.join('·')+'을 불러오지 못했습니다.']:[])];
    $('integrityWarning').textContent=warnings.join(' ');
    $('integrityWarning').hidden=!warnings.length;$('retryAdmission').hidden=!warnings.length;
  }
  $('retryAdmission').onclick=async()=>{
    if(!currentMatch)return;
    const match=currentMatch,token=++serial;resetReport();
    $('status').textContent='자료를 다시 확인하고 있습니다…';
    try{await choose(match,token,{refresh:true});}catch{fail(token);}
  };
  function fail(token){if(token===serial)$('status').textContent='결과를 열지 못했습니다. 새로고침 후 다시 조회해주세요.';}
  const input=$('name'), suggestions=$('suggestions');
  let pendingTimer, suggestionToken=0, lastLetter, lastBucket, composing=false;
  function closeSuggestions(){
    clearTimeout(pendingTimer);++suggestionToken;
    suggestions.hidden=true;suggestions.replaceChildren();
  }
  async function fetchNames(letter){
    return loadFile(hex(await sign('suggest-path:'+letter)),await sign('suggest-key:'+letter),true);
  }
  async function matchingNames(query){
    const [letter]=query;
    if(letter!==lastLetter){
      lastLetter=letter;
      lastBucket=fetchNames(letter);
    }
    let rows;
    try{rows=await lastBucket;}catch(err){if(lastLetter===letter)lastLetter=null;throw err;}
    return (rows||[]).filter(([name])=>normalize(name).includes(query)).sort(([a,,c],[b,,d])=>
      Number(!normalize(a).startsWith(query))-Number(!normalize(b).startsWith(query))||a.localeCompare(b,'ko')||c.localeCompare(d,'ko'));
  }
  function showSuggestions(options){
    suggestions.replaceChildren(...options.map(([name,index,branch,tail])=>{
      const button=el('button');button.type='button';
      button.append(el('b',name),el('small',[branch,tail&&'끝 '+tail].filter(Boolean).join(' · ')));
      button.onclick=()=>{input.value=name;input.focus();lookup(index);};
      return button;
    }));
    suggestions.hidden=!options.length;
  }
  input.oninput=()=>{
    ++serial;resetReport();closeSuggestions();
    const query=normalize(input.value),token=suggestionToken;
    if(!access?.suggestions||!query)return;
    pendingTimer=setTimeout(async()=>{
      try{
        const options=await matchingNames(query);
        if(token===suggestionToken)showSuggestions(options);
      }catch{if(token===suggestionToken)$('status').textContent='이름 추천을 불러오지 못했습니다. 이름 전체로 조회할 수 있습니다.';}
    },100);
  };
  document.addEventListener('focusin',e=>{if(!$('search').contains(e.target))closeSuggestions();});
  document.addEventListener('pointerdown',e=>{if(!$('search').contains(e.target))closeSuggestions();});
  input.oncompositionstart=()=>{composing=true;};
  input.oncompositionend=()=>{composing=false;};
  $('search').onkeydown=e=>{
    if(e.isComposing||e.keyCode===229)return;
    if(e.key==='Escape'){closeSuggestions();input.focus();return;}
    if(suggestions.hidden)return;
    const option=e.target.closest('#suggestions button');
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){
      e.preventDefault();
      (e.key==='ArrowDown'?(option?option.nextElementSibling||option:suggestions.firstElementChild):(option?.previousElementSibling||input)).focus();
    }
  };
  $('search').onsubmit=e=>{e.preventDefault();if(!composing)lookup();};
  async function lookup(index){
    closeSuggestions();
    const name=normalize(input.value), token=++serial, menuToken=suggestionToken;
    resetReport();if(!name)return;
    $('status').textContent='조회 중입니다…';
    try{
      const id=hex(await sign('path:'+name));
      const matches=await loadFile(id,await sign('name-key:'+name),true);
      if(token!==serial)return;
      if(!matches){
        const options=access.suggestions?await matchingNames(name):[];
        if(token!==serial)return;
        if(options.length===1){input.value=options[0][0];return lookup(options[0][1]);}
        $('status').textContent=options.length?'학생을 선택해 주세요.':'일치하는 학생이 없습니다. 이름을 확인해주세요.';
        if(menuToken===suggestionToken)showSuggestions(options);return;
      }
      if(Number.isInteger(index)){await choose(matches[index],token);return;}
      if(matches.length===1){await choose(matches[0],token);return;}
      $('status').textContent='같은 이름의 학생이 있습니다. 분원과 끝번호를 확인해주세요.';
      $('choices').replaceChildren(...matches.map(m=>{
        const b=el('button',m.branch+(m.tail?' · 끝 '+m.tail:''));
        b.onclick=()=>{const t=++serial;choose(m,t).catch(()=>fail(t));};
        return b;
      }));
    }catch(err){if(token===serial)$('status').textContent=err.message.includes('갱신')?err.message:'조회하지 못했습니다. 잠시 후 다시 시도해주세요.';}
  }
  function sortChallengeDepartments(list){
    const gaps=new Map();
    for(const label of list.querySelectorAll('.deptGap')){
      const line=label.closest('.dept');
      if(line.dataset.notOffered==='1'){
        label.remove();line.removeAttribute('aria-description');continue;
      }
      const gap=Number(label.dataset.gap);
      gaps.set(line,gap);
      const group=line.parentElement;
      if(group.classList.contains('unitGroup'))gaps.set(group,Math.min(gaps.get(group)??Infinity,gap));
    }
    // Keep other verdicts, group headings and quota details in their original slots.
    function sortSlots(parent){
      const children=[...parent.children], ranked=children.filter(node=>gaps.has(node));
      const ordered=ranked.slice().sort((a,b)=>gaps.get(a)-gaps.get(b));
      if(ordered.every((node,i)=>node===ranked[i]))return;
      let i=0;
      parent.replaceChildren(...children.map(node=>gaps.has(node)?ordered[i++]:node));
    }
    const groups=list.querySelectorAll(':scope > .unitGroup');
    for(const group of groups)sortSlots(group);
    sortSlots(list);
    $('deptGapNote').hidden=!gaps.size;
    $('deptGapNote').textContent=[...groups].some(group=>group.querySelectorAll('.deptGap').length>1)
      ?'도전 학과는 적정 하한에 가까운 순입니다. 여러 전형·전공이 묶이면 가장 가까운 항목을 기준으로 정렬합니다.'
      :'도전 학과는 적정 하한까지 남은 백분위 점수가 작은 순입니다.';
  }
  function admissionText(state,shownGroups,track){
    if(['not_offered','restricted'].includes(state.status))return '2027 '+(state.status==='restricted'?'해당 전형 지원 불가':'미선발');
    if(state.provisional&&state.eligible)return '2027 모집표 미연결';
    if(state.status!=='offered')return state.issues.find(i=>['guide-load','unverified-guide','unknown-admission'].includes(i.code))?.text||'올해 모집 확인 필요';
    return state.entries.map(e=>{
      if(e.limit)return selectionText(e);
      if(e.individual)return '개별 모집 '+e.seats+'명';
      const pool=e.group||(e.shared?e.unit:null);
      const group=pool&&shownGroups?JSON.stringify([e.campus||state.currentCampus,track,pool]):null;
      const shown=group&&shownGroups.has(group);
      if(group)shownGroups.add(group);
      if(pool&&selectionText(e))return shown?pool.replace(/ 공동$/,'')+' 공동 선발':selectionText(e);
      return [e.label,Number.isFinite(e.seats)&&!shown?e.seats+'명':''].filter(Boolean).join(' ')||(shown?'공동 모집':'');
    }).join(' / ')||'2027 모집 확인';
  }
  const signalTag=label=>{
    const tag=el('span',label,'signalTag');
    const index=signalGuide.findIndex(([name])=>name===label);
    tag.dataset.signal=String(index);
    tag.title=signalGuide[index][1];
    return tag;
  };
  function signalList(labels){
    const list=el('div',null,'signalList');
    list.append(...labels.map(signalTag));return list;
  }
  function renderSignals(root,signal){
    const {labels,hits,months,refs,single,weighted}=signal;
    const block=el('section',null,'signalEvidence'),head=el('div',null,'signalHead');
    head.append(el('b','도전 근거'),signalList(labels));block.append(head);
    const number=n=>Number(n.toFixed(2)).toString();
    if(months.length){
      const history=months.map(({month,margin})=>{
        const value=single?number(margin+refs[0].low):(margin>0?'+':'')+number(margin);
        return Number(month.slice(-2))+'월 '+value;
      });
      block.append(el('p',(single?single+' 월별 백분위':'월별 하한 대비 차이')+'　'+history.join(' → ')));
      block.append(el('p','적정 하한 도달　'+months.length+'개월 중 '+hits+'개월'+(hits?' · '+months.filter(m=>m.reached).map(m=>Number(m.month.slice(-2))+'월').join(', '):'')));
    }
    for(const ref of refs){
      const name=weighted?'영어 상위 3회 + 최근 수학':ref.subject+' 상위 3회 평균';
      block.append(el('p',name+'　'+(Number.isFinite(ref.value)?ref.value.toFixed(1):'자료 부족')+' · 적정 하한 '+number(ref.low)));
    }
    const note=single?'한 달에 한 번이라도 하한에 닿으면 그 달을 한 번 셉니다.':
      '같은 날 같은 종류의 시험만 묶어 월별 차이의 중앙값을 봅니다. '+(weighted?'학과 반영 비율을 적용합니다.':'두 과목 중 하한 대비 차이가 낮은 쪽을 씁니다. 고점은 과목별 상위 3회 평균이 모두 하한에 닿아야 합니다.');
    const missing=[months.length<3?'최근 세 달의 비교 성적':'',refs.some(p=>!Number.isFinite(p.value))?'상위 3회 참고값':''].filter(Boolean);
    block.append(el('small',labels.length?note:missing.join(' 및 ')+' 부족으로 지표를 보류했습니다.'));
    root.append(block);
  }
  function renderAssessment(root,school,row){
    if(signals.get(row))renderSignals(root,signals.get(row));
    else if(row.admission.eligible&&row[4]==='도전'){
      const reason=row.admission.exam==='영어·수학'?'영어와 수학을 모두 비교할 수 없어':'필기 과목과 비교 구간을 확인할 수 없어';
      root.append(el('p',reason+' 도전 지표를 보류했습니다.','signalEvidence'));
    }
    const common=sharedBand(row.admission,row[3],reportCatalog.sharedBands);
    if(common){
      if(row.admission.eligible)$('recordGrade').querySelector('small').textContent='학과 참고';
      if(row.admission.guideOnly&&common.subjects){
        $('recordGrade').querySelector('small').textContent='학과 판정';
        $('recordGrade').querySelector('b').textContent='미산출';
      }
      root.append(showSharedBand(el,common,report.metrics,row.admission.naturalEnglish));
    }
    const groupOnly=row.admission.guideOnly&&common?.subjects;
    const state=row.admission,section=el('section',null,'assessmentSummary '+(state.eligible?(state.provisional?'provisional':'ready'):row[14]?'closed':'review'));
    section.append(el('p',state.eligible?(state.provisional?'참고 판정 · 2027 모집 확인 전':'모집·성적 대조 완료'):groupOnly?'공동 구간만 확인 가능':state.label,'assessmentStatus'),
      el('p',row[14]?'현재 전형에서 선발하지 않습니다. 학교 판정에서 제외하고 과거 자료로 보관합니다.':
        state.eligible&&state.provisional?'이 대학의 2027 모집표는 아직 상담 화면에 연결되지 않았습니다. 과거 합격 구간과 비교한 판정이며, 모집 여부와 인원은 모집요강에서 확인해 주세요.':
        state.eligible?(row[6]?'연결된 과거 자료로 추정한 비교 구간입니다. 아래 원기록과 추정 근거를 확인해 주세요.':'같은 모집단위의 과거 합격자 구간과 비교한 결과입니다.'):groupOnly?'이 학과만의 합격 표본이 부족해 학과 판정과 학교 순위에는 반영하지 않았습니다.':state.issues.map(i=>i.text).join(' '),'assessmentNote'));
    const facts=el('dl',null,'evidenceFacts');
    for(const [term,value] of [['현재 캠퍼스',state.currentCampus||'미기재'],['과거 캠퍼스',state.evidenceCampuses.join(' · ')||'원장 미기재'],
      ['명칭 연결',state.guideOnly?'2027 모집요강':state.match==='direct'?'현재 명칭 일치':'과거 명칭 연결'],['모집 기준',admissionText(state)]]){
      const pair=el('div');pair.append(el('dt',term),el('dd',value));facts.append(pair);
    }
    if(state.exam||state.naturalEnglish){
      const exam=el('div'),subject=state.exam||'영어';
      exam.append(el('dt','2027 모집요강 필기과목'),el('dd',subject+(['영어','수학'].includes(subject)?' 단독':''),'englishSubject'));facts.append(exam);
    }
    section.append(facts);
    if(state.sources.length){
      const detail=el('details',null,'evidenceSources');detail.append(el('summary','연결된 학과 자료 '+state.sources.length+'개'));
      for(const source of state.sources){
        const line=el('div',null,'evidenceSource');
        line.append(el('b',source.department),el('p',[source.school,source.campus||'캠퍼스 미기재',source.track+'편입',source.points?.map(p=>p.subject).join('·')].join(' · ')),
          el('small','저장된 참고 판정 '+source.band));
        if(source.reason)line.append(el('p',source.reason));
        detail.append(line);
      }
      if(state.duplicateCount)detail.append(el('p','같은 모집단위는 한 번만 집계하며 서로 다른 기록의 점수를 임의로 합치지 않습니다.'));
      section.append(detail);
    }
    root.append(section);
    if(state.eligible)renderComparison(root,row);
    else if(row[8]?.length){const past=el('details',null,'historicalComparison');past.append(el('summary','과거 성적 참고'));renderComparison(past,row);root.append(past);}
    const recent=el('div');root.append(recent);void recentForUnit(recent,school,row);
    root.append(floors.assessment(school.school,row));
  }
  function renderRows(){
    window.applicationRecords.clearPreview();
    const school=selected==null?null:report.schools[selected];
    $('school').textContent=school?.school||'학과별 결과';
    showPractice(report,school?.school,practiceResults(report));
    const schoolScores=(report?.pastScores||[]).filter(([,name])=>name===school?.school);
    $('schoolPastScores').hidden=!schoolScores.length;
    $('schoolPastScores').textContent=schoolScores.length?'기출 OMR · '+schoolScores.map(([year,,subject,score,max])=>year+' '+subject+' '+scoreText(score,max)).join(' · '):'';
    const q=normalize($('department').value),field=$('field').value,track=$('track').value;
    const matchesName=departmentMatcher(q);
    const units=(school?.rows||[]).filter(row=>reportModel.matchesTrack(track,row));
    const scopes=new Map();
    for(const row of units){
      if(!reportModel.matchesField(field,school.school,row))continue;
      const info=selectionScope(row.admission,row[3]);
      if(info)scopes.set(info.key,info);
    }
    const pickerGroup=$('poolGroup'),prior=pickerGroup.value;
    pickerGroup.replaceChildren(new Option('전체 모집단위',''),...[...scopes.values()].map(info=>new Option(info.label,info.key)));
    if(scopes.has(prior))pickerGroup.value=prior;
    $('poolFilter').hidden=!scopes.size;
    $('poolHint').textContent=scopes.get(pickerGroup.value)?.note||'선발 묶음을 선택하면 함께 뽑는 모집단위만 보입니다. 학교 판정은 그대로 유지됩니다.';
    const matching=units.filter(row=>(!pickerGroup.value||selectionScope(row.admission,row[3])?.key===pickerGroup.value)&&
      [row[0],...(row.admission.sources.map(s=>s.department)),...(school.majors?.[row[0]]||[]),row.admission.placement?.faculty||''].some(matchesName));
    const rows=matching.filter(row=>reportModel.matchesField(field,school.school,row));
    $('allFields').hidden=matching.length===rows.length;$('allFields').textContent='계열 전체로 보기 ('+matching.length+'건)';
    $('quotaSchool').hidden=!school;
    if(school)$('quotaSchool').href='quotas/?school='+encodeURIComponent(school.school);
    $('quotaSchool').textContent='2027 모집인원·전형일정 ↗';
    $('fieldBasis').hidden=!school;$('fieldBasis').textContent='자연계 중 필기 영어만 보는 모집단위는 인문·자연에서 모두 볼 수 있습니다.';
    const commonOnly=new Set(rows.filter(r=>r.admission.guideOnly&&sharedBand(r.admission,r[3],reportCatalog.sharedBands)?.subjects));
    const active=rows.filter(r=>r.admission.eligible),guideOnly=rows.filter(r=>r.admission.guideOnly&&!commonOnly.has(r)),
      review=rows.filter(r=>!r.admission.eligible&&!r.admission.guideOnly&&!r[14]),closed=rows.filter(r=>r[14]);
    const guide=$('challengeGuide');
    guide.hidden=!active.some(row=>row[4]==='도전');
    if(!guide.hidden&&!guide.querySelector('.signalTag')){
      for(const [label,description] of signalGuide){
        const line=el('div');line.append(signalTag(label),el('span',description));guide.append(line);
      }
      guide.append(el('p','조건이 겹치면 함께 표시합니다. 자료가 부족하면 지표를 보류합니다. 기본 판정과 순위에는 영향이 없습니다.'));
    }
    const provisional=active.filter(r=>r.admission.provisional).length;
    $('schoolIntegrity').textContent=school?(provisional===active.length&&active.length?'2027 모집표 미연결 · 참고 판정 '+active.length:'판정 '+active.length+(provisional?' (모집표 미연결 '+provisional+')':''))+(commonOnly.size?' · 공동 구간만 '+commonOnly.size:'')+' · 확인 필요 '+review.length+(guideOnly.length?' · 성적 자료 없음 '+guideOnly.length:'')+' · 미선발 '+closed.length:'';
    $('schoolIntegrity').hidden=!school;
    const reasons=new Map((school?.rows||[]).map((row,i)=>[row,school.reasons?.[i]]));
    const lineRows=new Map(),shownGroups=new Set();
    function build(list){
      const out=[],groups=new Map();
      const compactKau=track==='전체'&&school?.school===kauName&&list.filter(row=>row[0]===airBusiness).length>1;
      for(const row of list){
        const [name,f,c,t,b,,estimate]=row,state=row.admission;
        const compact=compactKau&&name===airBusiness;
        const line=el('div',null,'dept'),title=el('div'),verdict=el('div',null,'verdict');
        lineRows.set(line,row);
        const heading=track==='전체'?(t==='특별전형'?t:t+'편입'):name;
        const meta=el('small',[state.naturalEnglish&&f!=='이학·사회'?'자연':f,c,track==='전체'?'':t+'편입'].filter(Boolean).join(' · '));
        title.append(el('b',heading));
        if(!compact)title.append(meta);
        const examLabel=state.exam==='수학'?'필기 수학만':state.naturalEnglish?'필기 영어만':'';
        if(examLabel)meta.prepend(el('strong',examLabel,'englishExamBadge'));
        const quote=admissionText(state,shownGroups,t);
        const quota=el('small',quote,'currentSeats');
        if(state.entries[0]?.limit){
          const e=state.entries[0];
          quota.replaceChildren(el('strong',e.selection),' · '+[e.pool,e.limit].filter(Boolean).join(' · '));
        }
        const seats=compact&&state.status==='offered'&&state.entries.length===1?state.entries[0].seats:null;
        if(Number.isInteger(seats))quota.replaceChildren(el('strong',seats+'명'));
        title.append(quota);
        const common=sharedBand(state,t,reportCatalog.sharedBands);
        if(state.eligible&&challengeGaps.has(row)){const gap=challengeGaps.get(row),label=el('span',(common?'학과 ':'')+gapText(gap),'deptGap');label.dataset.gap=String(gap??Infinity);title.firstChild.after(label);}
        const shownLabel=commonOnly.has(row)?'공동 참고':state.label;
        const verdictBadge=badge(state.eligible?b:shownLabel);
        if(common&&state.eligible)verdict.append(el('small','학과 참고','unitReference'));
        verdict.append(verdictBadge);
        if(common?.subjects)quota.append(el('span',' · 공동 구간 보기','sharedLink'));
        if(state.eligible&&estimate)verdict.append(el('small',estimate==='midpoint'?'중위권(예상)':estimate));
        if(!signals.has(row)&&state.eligible&&b==='도전')signals.set(row,challengeSignals(row,report));
        const labels=signals.get(row)?.labels||[];
        if(labels.length)title.append(signalList(labels));
        line.dataset.admissionStatus=state.status;line.dataset.notOffered=row[14]?'1':'0';line.dataset.blocked=state.canApply?'0':'1';
        line.dataset.unitId=state.id;
        const record={school:school.school,campus:state.currentCampus,department:name,field:f,track:t,verdict:state.eligible?b:state.label};
        window.applicationRecords.bind(line,record,verdict,reasons.get(row),estimate,
          (root,chart)=>{renderAssessment(chart,school,row);void renderQuotaBasis(root,school,row);},c,state);
        line.append(title,verdict);
        if(track==='전체'){
          const key=JSON.stringify([c,name]);let group=groups.get(key);
          if(!group){
            group=el('section',null,compact?'unitGroup compactUnit':'unitGroup');
            group.append(el('h3',name));
            if(compact){
              const majors=school.majors?.[name];
              if(majors?.length)group.append(el('small',majors.join(' · ')));
              group.append(el('small','영어고사 · 2027 공동 모집'));
            }
            groups.set(key,group);out.push(group);
          }
          group.append(line);
        }else out.push(line);
        line.setAttribute('aria-label',[name,c,t,examLabel,shownLabel,...labels].filter(Boolean).join(' · '));
      }
      return out;
    }
    const elements=build(active);
    if(commonOnly.size){
      const group=el('details',null,'reviewGroup');
      group.open=true;
      group.append(el('summary','공동선발 구간만 확인 가능 '+commonOnly.size+'개'),...build([...commonOnly]));
      elements.push(group);
    }
    if(!active.length&&!guideOnly.length&&!commonOnly.size&&school){
      let message='검색 조건에 맞는 학과가 없습니다.';
      if(rows.length)message='현재 판정에 사용할 학과가 없습니다. 아래 확인 자료에서 근거를 살펴보세요.';
      else if(matching.length){
        const fields=matching.map(r=>isAirBusiness(school.school,r[0])?'인문':r[1]).filter(Boolean);
        message=([...new Set(fields)].join('·')||'다른')+' 계열에 검색 결과가 있습니다. 위에서 ‘계열 전체로 보기’를 선택해 주세요.';
      }
      elements.push(el('p',message,'emptyAssessment'));
    }
    if(guideOnly.length){const group=el('details',null,'reviewGroup');group.dataset.admissionOnly='true';group.open=!!q||!!pickerGroup.value||!active.length;
      group.append(el('summary','2027 모집 확인 · 성적 자료 없음 '+guideOnly.length+'개'),...build(guideOnly));elements.push(group);}
    if(review.length){const group=el('details',null,'reviewGroup');group.open=!!q||!!pickerGroup.value||!active.length;group.append(el('summary','확인 필요 '+review.length+'개'),el('p','연결 근거 또는 모집·성적 정보를 확인한 뒤 현재 판정에 반영합니다.'),...build(review));elements.push(group);}
    if(closed.length){const group=el('details',null,'closedGroup');group.open=!!q;group.append(el('summary','2027 미선발 · 과거 자료 '+closed.length+'개'),...build(closed));elements.push(group);}
    $('rows').replaceChildren(...elements);sortChallengeDepartments($('rows'));$('rows').scrollTop=0;
    $('schoolAnalysis').hidden=!school;
    if(!school)return;
    const lines=[...$('rows').querySelectorAll('.dept')],picker=$('analysisUnit');
    picker.replaceChildren(...lines.map((line,i)=>{
      const row=lineRows.get(line),state=row.admission;
      return new Option([row[0],row[3],state.currentCampus||row[2],state.exam==='수학'?'필기 수학만':state.naturalEnglish?'필기 영어만':'',state.eligible?'':commonOnly.has(row)?'공동 참고':state.label].filter(Boolean).join(' · '),String(i));
    }));
    function show(line){
      analysisRow=lineRows.get(line);
      picker.selectedIndex=lines.indexOf(line);picker.disabled=!lines.length;
      $('analysisTitle').textContent=school.school+' 성적 비교';
      window.renderReportRadar(report,school.school,analysisRow,analysisRow?.[0],
        isAirBusiness(school.school,analysisRow?.[0])?'인문':analysisRow?.[1]||field);
      if(analysisRow?.admission.exam==='수학'){
        $('radarCard').replaceChildren(el('h3','수학 단독 전형'),el('p','영어 기출 궁합은 이 모집단위의 판정에 반영하지 않습니다.'));
        $('radarFocus').hidden=true;
      }
    }
    show(lines.find(line=>lineRows.get(line)===analysisRow)||lines[0]);
    picker.onchange=()=>lines[picker.selectedIndex]?.click();
    for(const line of lines){
      line.addEventListener('click',()=>show(line));
      line.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')show(line);});
    }
  }
  function renderSchools(){
    const field=$('field').value, track=$('track').value;
    const view=report.views[field+'|'+track];
    const scope=$('scopeSchool').value;
    const visible=view.filter(([i,b])=>(band==='전체'||b===band)&&(!scope||report.schools[i].rows.some(row=>
      reportModel.matchesTrack(track,row)&&reportModel.matchesField(field,report.schools[i].school,row)&&
      selectionScope(row.admission,row[3])?.scope===scope)));
    $('poolGroup').value='';
    const practice=practiceResults(report);
    const fitting=new Set(report.examFit?.fields?.[field]);
    const fits=([i,b])=>b!=='판정 자료 없음'&&fitting.has(report.schools[i].school);
    $('fitNote').hidden=!visible.some(fits);
    $('fitNote').textContent=report.examFit?'영어 기출 OMR '+report.examFit.attempts+'회와 대학별 출제 경향을 비교했습니다.':'';
    if(!visible.some(([i])=>i===selected))selected=visible[0]?.[0]??null;
    $('count').textContent=visible.length+'개교';
    $('bands').replaceChildren(...bands.map(b=>{
      const btn=el('button',b==='판정 자료 없음'?'확인 필요':b);btn.setAttribute('aria-pressed',String(b===band));
      btn.onclick=()=>{band=b;$('department').value='';renderSchools();};return btn;
    }));
    $('schoolBand').replaceChildren();
    $('schools').dataset.filter=band;
    $('gapNote').hidden=!visible.some(([,b])=>b==='도전');
    $('schools').replaceChildren(...visible.map(entry=>{
      const [i,b,distance]=entry;
      const school=report.schools[i], grades=school.rows.filter(r=>r.admission.eligible &&
        reportModel.matchesField(field,school.school,r) && matchesTrack(track,r));
      const estimated=grades.length>0 && grades.every(r=>r[6]);
      const schoolBadge=badge(b==='판정 자료 없음'?'확인 필요':b);
      if(estimated)schoolBadge.append(' (예상)');
      const btn=el('button'), name=el('span',school.school,'schoolName');
      btn.append(name);
      if(fits(entry))btn.append(el('small','기출 궁합 좋음','schoolFit'));
      if(practice.has(school.school)){
        const mark=el('small','백분위 대비 기출 점검','practiceFlag');mark.dataset.practiceFlag=school.school;btn.append(mark);
      }
      if(b==='도전')btn.append(el('small',gapText(distance),'schoolGap'));
      if(grades.length&&grades.every(r=>r.admission.provisional))btn.append(el('small','모집 확인 전','schoolProvisional'));
      btn.append(schoolBadge);
      btn.setAttribute('aria-current',String(i===selected));
      if(i===selected)$('schoolBand').append(schoolBadge.cloneNode(true));
      btn.onclick=()=>{selected=i;$('department').value='';renderSchools();};return btn;
    }));
    if(!visible.length)$('schools').textContent='판정할 수 있는 학교가 없습니다.';
    renderRows();
  }
  $('poolGroup').onchange=()=>{$('department').value='';renderRows();};
  $('scopeSchool').onchange=$('track').onchange=$('field').onchange=()=>{band='전체';$('department').value='';renderSchools();};
  $('department').oninput=renderRows;
  $('allFields').onclick=()=>{
    $('field').value='전체';
    const newBand=report.views['전체|'+$('track').value].find(([i])=>i===selected)?.[1];
    if(band!==newBand)band='전체';
    renderSchools();
  };
})();
import {challengeSignals,signalGuide} from './challenge-signals.js?v=20261224-signals';
