// 학사운영실 화면 회귀 검사. 합성 데이터만 사용한다.
//   node scripts/verify-academy.mjs [--shots 폴더]
// academy/를 임시 폴더에 복사하고 academy.js를 scripts/academy-stub.js로 바꾼 뒤
// 업무 홈·학생 상세·반 출석부·학생 응시 화면을 PC(1280)·휴대폰(390) 폭에서 검사한다. 로그인 없는 체험 화면은 verify-academy-preview.mjs가 검사한다.
import {createServer} from 'node:http';
import {cp,mkdtemp,readFile,rm,mkdir} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {tmpdir} from 'node:os';
import {join,extname,resolve,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {deflateRawSync} from 'node:zlib';
import {verifyPreview} from './verify-academy-preview.mjs';

const require=createRequire(import.meta.url);
let chromium;
try{({chromium}=require('playwright'));}
catch{console.error('playwright가 필요합니다: npm i --no-save playwright && npx playwright install chromium');process.exit(2);}

const repo=fileURLToPath(new URL('../',import.meta.url));
const shotArg=process.argv.indexOf('--shots'),shots=shotArg>0?resolve(process.argv[shotArg+1]):'';
const root=await mkdtemp(join(tmpdir(),'academy-verify-'));
await cp(join(repo,'academy'),join(root,'academy'),{recursive:true});
await cp(join(repo,'scripts/academy-stub.js'),join(root,'academy/academy.js'));
if(shots)await mkdir(shots,{recursive:true});

const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.woff2':'font/woff2'};
const server=createServer(async(req,res)=>{
  let path=decodeURIComponent(new URL(req.url,'http://x').pathname);
  if(path.endsWith('/'))path+='index.html';
  const file=resolve(root,'.'+path);
  if(!file.startsWith(root+sep)){res.writeHead(403).end();return;}
  try{res.writeHead(200,{'Content-Type':types[extname(file)]||'application/octet-stream'}).end(await readFile(file));}
  catch{res.writeHead(404).end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const base='http://127.0.0.1:'+server.address().port+'/academy/';

// 합성 엑셀(.xlsx) 생성: 공유 문자열·숫자 셀·deflate 압축을 섞어 실제 엑셀 저장 형식을 흉내 낸다.
// xlsx(줄들) 또는 여러 시트 xlsx({이름:줄들, ...}). 이름이 '숨김'으로 시작하면 숨긴 시트로 만든다.
function xlsx(input){
  const sheets=Array.isArray(input)?[['명단',input]]:Object.entries(input);
  const esc=v=>String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;');
  const strings=[],sid=v=>{let i=strings.indexOf(v);if(i<0){strings.push(v);i=strings.length-1;}return i;};
  const colName=i=>String.fromCharCode(65+i);
  const sheet=rows=>'<?xml version="1.0" encoding="UTF-8"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>'+
    rows.map((r,ri)=>'<row r="'+(ri+1)+'">'+r.map((v,ci)=>v===''?'':typeof v==='number'?'<c r="'+colName(ci)+(ri+1)+'"><v>'+v+'</v></c>':'<c r="'+colName(ci)+(ri+1)+'" t="s"><v>'+sid(v)+'</v></c>').join('')+'</row>').join('')+'</sheetData></worksheet>';
  const pages=sheets.map(([,rows],i)=>['xl/worksheets/sheet'+(i+1)+'.xml',sheet(rows)]);
  const files={'[Content_Types].xml':'<Types/>',
    'xl/workbook.xml':'<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>'+sheets.map(([name],i)=>'<sheet name="'+name+'" sheetId="'+(i+1)+'"'+(name.startsWith('숨김')?' state="hidden"':'')+' r:id="rId'+(i+1)+'"/>').join('')+'</sheets></workbook>',
    'xl/_rels/workbook.xml.rels':'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+pages.map((_,i)=>'<Relationship Id="rId'+(i+1)+'" Target="worksheets/sheet'+(i+1)+'.xml"/>').join('')+'</Relationships>',
    ...Object.fromEntries(pages),
    'xl/sharedStrings.xml':'<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'+strings.map(v=>'<si><t>'+esc(v)+'</t></si>').join('')+'</sst>'};
  const locals=[],centrals=[];let offset=0;
  for(const [name,text] of Object.entries(files)){
    const raw=Buffer.from(text),data=deflateRawSync(raw),n=Buffer.from(name);
    const local=Buffer.alloc(30);local.writeUInt32LE(0x04034b50,0);local.writeUInt16LE(8,8);local.writeUInt32LE(data.length,18);local.writeUInt32LE(raw.length,22);local.writeUInt16LE(n.length,26);
    const central=Buffer.alloc(46);central.writeUInt32LE(0x02014b50,0);central.writeUInt16LE(8,10);central.writeUInt32LE(data.length,20);central.writeUInt32LE(raw.length,24);central.writeUInt16LE(n.length,28);central.writeUInt32LE(offset,42);
    locals.push(local,n,data);centrals.push(central,n);offset+=30+n.length+data.length;
  }
  const cd=Buffer.concat(centrals),end=Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50,0);end.writeUInt16LE(Object.keys(files).length,8);end.writeUInt16LE(Object.keys(files).length,10);end.writeUInt32LE(cd.length,12);end.writeUInt32LE(offset,16);
  return Buffer.concat([...locals,cd,end]);
}
const results=[];
const check=(name,ok,detail='')=>{results.push({name,ok:!!ok,detail});};
// PC와 휴대폰을 동시에 검사한다. 클립보드가 섞이지 않게 브라우저를 따로 띄운다.
async function run(width,height,tag){
  const browser=await chromium.launch({env:{...process.env,LC_ALL:'C.UTF-8'}});  // 한글 파일 이름을 그대로 받게
  try{
    const context=await browser.newContext({viewport:{width,height}});context.setDefaultTimeout(8000);
    await context.grantPermissions(['clipboard-read','clipboard-write'],{origin:new URL(base).origin});
    const page=await context.newPage();
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{if(m.type()==='error'&&!m.text().includes('stub: daily-settings')&&!m.text().includes('ERR_FAILED'))errors.push(m.text());});
    await context.route('**docs.google.com/**',r=>r.abort());  // 일정 원본 시트는 검사에서 부르지 않는다(저장본을 쓴다)
    const overflow=()=>page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
    const shot=async name=>{if(shots)await page.screenshot({path:join(shots,tag+'-'+name+'.png'),fullPage:true});};
    const t=name=>tag+' · '+name;

    // 업무 홈: 반 링크에 오늘 복습 인원
    await page.goto(base);
    await page.waitForSelector('#classLinks a');
    check(t('업무 홈 오늘 복습 인원'),/오늘 복습 2명/.test(await page.textContent('#classLinks')));
    check(t('업무 홈 가로 넘침 없음'),await overflow()<=0);

    // 학생 상세 › 성적관리 플래너
    await page.goto(base+'?student=S0001');
    await page.waitForSelector('.review-plan');
    const plan=await page.textContent('.review-plan');
    check(t('학생 플래너 요약'),plan.includes('오답 단어 5개')&&plan.includes('반복 오답 1개'),plan.slice(0,80));
    check(t('학생 플래너 7일'),(await page.locator('.review-plan .rv-table tbody tr').count())===7);
    await page.evaluate(()=>{window.print=()=>{window.__sheets=document.querySelectorAll('#review-print .rv-sheet').length;};});
    await page.click('[data-act=review-print]');
    check(t('학생 복습지 인쇄 1장'),await page.evaluate(()=>window.__sheets)===1);
    check(t('복습지 정답 확인'),await page.evaluate(()=>document.querySelector('#review-print .rv-key')?.textContent.includes('abate — 줄다')));
    await page.click('[data-act=review-copy]');
    await page.waitForFunction(()=>document.getElementById('feedback').textContent);
    const message=await page.evaluate(()=>navigator.clipboard.readText());
    check(t('학생 전달 문구 복사'),message.includes('가상하나 학생 어휘 오답 복습 플래너')&&message.includes('abate(줄다)'),message.slice(0,120));
    check(t('학생 상세 가로 넘침 없음'),await overflow()<=0);
    await shot('학생상세');

    // 반 출석부
    await page.goto(base+'class.html');
    await page.waitForSelector('#review-summary .rv-top');
    check(t('반 오답 상위 단어'),/abate\s*2명/.test(await page.textContent('#review-summary')));
    await page.click('#copy-messages');
    await page.waitForFunction(()=>/복습 문구/.test(document.getElementById('notice').textContent));
    const batch=await page.evaluate(()=>navigator.clipboard.readText());
    check(t('반 전체 문구 일괄 복사'),batch.includes('가상하나')&&batch.includes('가상두리')&&!batch.includes('가상세찌'));
    await page.click('#copy-retest');
    await page.waitForFunction(()=>/명단/.test(document.getElementById('notice').textContent));
    const retest=await page.evaluate(()=>navigator.clipboard.readText());
    check(t('재시험·미응시 명단'),retest.includes('재시험·미응시 2명')&&retest.includes('가상하나')&&retest.includes('가상세찌'));
    await page.evaluate(()=>{window.print=()=>{window.__sheets=document.querySelectorAll('#review-print .rv-sheet').length;};});
    await page.click('#review-print-class');
    check(t('반 복습지 일괄 인쇄'),await page.evaluate(()=>window.__sheets)===3);
    check(t('반 출석부 가로 넘침 없음'),await overflow()<=0);
    await shot('반출석부');

    // 학생 응시: 이전 저장 키 이관과 결과 안내
    await page.goto(base+'student.html?room=r');
    await page.evaluate(()=>{sessionStorage.clear();sessionStorage.setItem('bupyeong:r','done');});
    await page.reload();
    await page.waitForSelector('.studentcard');
    const keys=await page.evaluate(()=>[sessionStorage.getItem('class:r'),sessionStorage.getItem('bupyeong:r')]);
    check(t('이전 입실 키 이관'),keys[0]==='done'&&keys[1]===null,JSON.stringify(keys));
    const card=await page.textContent('#content');
    check(t('결과 화면 오답 목록'),card.includes('틀린 단어 2개')&&card.includes('정답 줄다')&&card.includes('내 답 늘다')&&card.includes('미응답')&&!card.includes('부평'),card.slice(0,120));
    check(t('결과 화면 오답 이스케이프'),(await page.locator('.review-list i').count())===0&&card.includes('<i>vivid</i>'));
    check(t('결과 화면 복습 일정'),/복습 일정: .+ · .+ · .+/.test(card));
    await page.evaluate(()=>sessionStorage.setItem('class:r','legacy'));
    await page.reload();
    await page.waitForSelector('.review-list');
    const legacy=await page.textContent('#content');
    check(t('구형 정답표는 정답 숨김'),legacy.includes('재시험을 통과하면 정답 뜻이 표시됩니다')&&!legacy.includes('정답 줄다'));
    await shot('학생결과');
    // 선생님이 낮에 반을 옮기면 마감 안내가 아니라 새 반으로 입실하라고 알려 준다
    await page.evaluate(()=>window.dispatchEvent(new CustomEvent('academy-closed',{detail:'수업 반이 바뀌었습니다. 새 반 수업에 들어가려면 입구 QR을 다시 스캔하거나 새 반 링크로 입실하세요.'})));
    await page.waitForFunction(()=>/반이 바뀌었습니다/.test(document.getElementById('notice').textContent));
    check(t('반을 옮긴 학생 폰: 다시 입실 안내'),(await page.locator('#content form').count())===1&&await page.evaluate(()=>!sessionStorage.getItem('class:r')),await page.textContent('#content'));

    // 학생 응시: 고른 답 보존(미응답은 비워 둠)
    await page.evaluate(()=>{sessionStorage.clear();sessionStorage.setItem('class:r','exam');});
    await page.reload();
    await page.waitForSelector('#exam');
    await page.check('input[name=q1][value="2"]');
    await page.reload();
    await page.waitForSelector('#exam');
    check(t('새로고침 후 답 복원'),await page.isChecked('input[name=q1][value="2"]')&&(await page.textContent('#answered')).startsWith('1 /'));
    check(t('미응답 문항은 비움'),(await page.locator('input[name=q0]:checked').count())===0);
    check(t('응시 화면 가로 넘침 없음'),await overflow()<=0);
    await shot('학생응시');
    await page.check('input[name=q0][value="0"]');
    await page.click('#exam button[type=submit]');
    await page.waitForSelector('.studentcard');
    check(t('제출 후 임시 답안 삭제'),await page.evaluate(()=>!Object.keys(sessionStorage).some(k=>k.startsWith('draft:'))));

    // 운영 규칙 배포 전: 스위치는 잠기고 안내만 보인다
    await page.evaluate(()=>{localStorage.clear();sessionStorage.clear();localStorage.setItem('stub:kiosk','denied');});
    await page.goto(base+'class.html');
    await page.waitForSelector('#kiosk-setting:not([hidden])');
    check(t('규칙 배포 전 스위치 잠금'),await page.isDisabled('#kiosk-enabled')&&await page.isVisible('#kiosk-unavailable'));
    await page.goto(base);
    await page.waitForSelector('#classLinks a');
    await page.waitForTimeout(300);
    check(t('규칙 배포 전 업무 홈 오류 없음'),!/자동 열기/.test(await page.textContent('#feedback')));
    // 입구 태블릿: 반 출석부 스위치 → 오늘 출석 자동 열기
    await page.evaluate(()=>{localStorage.clear();sessionStorage.clear();});
    await page.goto(base+'class.html');
    await page.waitForSelector('#kiosk-setting:not([hidden])');
    check(t('태블릿 스위치 표시(소속 분원)'),!(await page.isChecked('#kiosk-enabled'))&&!(await page.isDisabled('#kiosk-enabled'))&&!(await page.isVisible('#kiosk-unavailable')));
    await page.check('#kiosk-enabled');
    await page.waitForFunction(()=>/자동 열기/.test(document.getElementById('notice').textContent));
    const calls=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('stub:calls')||'[]'));
    let made=await calls();
    check(t('스위치 켜면 오늘 출석 열기'),made.some(c=>c.route==='kiosk-config'&&c.body.enabled===true)&&made.some(c=>c.route==='class/auto'&&c.body.classroom==='오전반'),JSON.stringify(made));
    await shot('반출석부-태블릿');
    // 입구 태블릿 연결: 켜면 연결 버튼이 보이고, 누르면 2분 동안 한 번 쓰는 연결 QR(태블릿 계정·로그인 없음)
    await page.waitForSelector('#kiosk-actions:not([hidden])');
    await page.click('#kiosk-pair');
    await page.waitForSelector('#pair-qr[src]');
    made=await calls();
    check(t('입구 태블릿 연결 QR 표시(남은 시간)'),made.some(c=>c.route==='kiosk-pair'&&c.body.branch==='시연'&&c.body.renew===false)&&/^[12]:\d\d 남음$/.test(await page.textContent('#pair-time')),await page.textContent('#pair-time'));
    check(t('연결 QR 주소: 태블릿 화면 + 분원·토큰만'),await page.evaluate(()=>{const u=new URL(document.getElementById('pair-dialog').dataset.url),h=new URLSearchParams(u.hash.slice(1));
      return u.pathname.endsWith('/kiosk.html')&&!u.search&&h.get('b')==='시연'&&h.get('p')==='ab'.repeat(16)&&[...h.keys()].length===2;}));
    check(t('연결 QR 창 가로 넘침 없음'),await overflow()<=0);
    await shot('반출석부-태블릿연결');
    page.once('dialog',d=>d.accept());
    await page.click('#pair-dialog summary');
    await page.click('#pair-renew');
    await page.waitForFunction(()=>JSON.parse(localStorage.getItem('stub:calls')||'[]').some(c=>c.route==='kiosk-pair'&&c.body.renew===true));
    check(t('분실·교체: 확인 후 기존 태블릿 끊고 새 연결 QR'),await page.isVisible('#pair-qr[src]'));
    await page.click('#pair-dialog .pair-buttons form button');
    const cleared=await page.waitForFunction(()=>!document.getElementById('pair-dialog').open&&!document.getElementById('pair-qr').hasAttribute('src'),null,{timeout:3000}).then(()=>true,()=>false);
    check(t('연결 QR 창을 닫으면 QR 지움'),cleared,await page.evaluate(()=>JSON.stringify({open:document.getElementById('pair-dialog').open,src:document.getElementById('pair-qr').getAttribute('src')?.slice(0,20)})));
    // [새 QR]을 두 번 빨리 누르면(요청이 겹침) 마지막 QR만 남는다: 먼저 끝난 1.2초짜리 QR의 시계가 새 QR을 지우면 안 됨
    await page.click('#kiosk-pair');
    await page.waitForSelector('#pair-qr[src]');
    await page.evaluate(()=>localStorage.setItem('stub:pairMs','1200,120000'));
    await page.evaluate(()=>{const b=document.getElementById('pair-again');b.click();b.click();});
    await page.waitForTimeout(2500);
    check(t('새 QR 두 번 누름: 마지막 QR 유지(먼저 받은 QR 시계가 지우지 않음)'),await page.isVisible('#pair-qr[src]')&&/^[12]:\d\d 남음$/.test(await page.textContent('#pair-time')),await page.textContent('#pair-time'));
    await page.click('#pair-dialog .pair-buttons form button');
    await page.evaluate(()=>localStorage.removeItem('stub:pairMs'));

    // 업무 홈 로그인 시 자동 열기
    await page.evaluate(()=>{localStorage.setItem('stub:calls','[]');localStorage.removeItem('attendance-auto:시연');});
    await page.goto(base);
    await page.waitForFunction(()=>/오늘 출석 자동 열기/.test(document.getElementById('feedback').textContent));
    made=await calls();
    check(t('업무 홈 로그인 시 자동 열기'),made.filter(c=>c.route==='class/auto').length===1,JSON.stringify(made));
    await page.evaluate(()=>localStorage.setItem('stub:calls','[]'));
    await page.goto(base);
    await page.waitForSelector('#classLinks a');
    await page.waitForTimeout(300);
    check(t('같은 날 업무 홈을 다시 열면 반복 안 함'),!(await calls()).some(c=>c.route==='class/auto'));
    // 켜 둔 업무 홈: 다시 볼 때 오늘 기록이 없으면(밤새 켜 두어 날짜가 바뀜) 자동 열기, 같은 날은 반복 안 함
    await page.evaluate(()=>{localStorage.setItem('stub:calls','[]');localStorage.removeItem('attendance-auto:시연');document.dispatchEvent(new Event('visibilitychange'));});
    await page.waitForFunction(()=>JSON.parse(localStorage.getItem('stub:calls')||'[]').some(c=>c.route==='class/auto'));
    check(t('켜 둔 업무 홈: 날짜가 바뀌면 다시 볼 때 자동 열기'),(await calls()).filter(c=>c.route==='class/auto').length===1);
    await page.evaluate(()=>{localStorage.setItem('stub:calls','[]');document.dispatchEvent(new Event('visibilitychange'));});
    await page.waitForTimeout(300);
    check(t('켜 둔 업무 홈: 같은 날 다시 볼 때 반복 안 함'),!(await calls()).some(c=>c.route==='class/auto'));
    // PC 시계가 틀리면 열지도 정리하지도 않고 알린다
    await page.evaluate(()=>{localStorage.setItem('stub:day','2020-01-01');localStorage.setItem('stub:calls','[]');for(const k of ['attendance-auto:시연','attendance-sweep:시연'])localStorage.removeItem(k);});
    await page.reload();await page.waitForFunction(()=>/실제 날짜\(2020-01-01\)/.test(document.getElementById('feedback').textContent));
    await page.waitForTimeout(150);
    check(t('PC 날짜가 실제와 다르면 자동 열기·결석 정리를 멈춤'),!(await calls()).some(c=>/class\/(auto|sweep)/.test(c.route)));
    await page.evaluate(()=>localStorage.removeItem('stub:day'));
    await page.evaluate(()=>{localStorage.setItem('stub:kiosk','0');localStorage.setItem('stub:calls','[]');localStorage.removeItem('attendance-auto:시연');});
    await page.goto(base);
    await page.waitForSelector('#classLinks a');
    await page.waitForTimeout(300);
    check(t('태블릿 꺼진 분원은 자동 열기 안 함'),!(await calls()).some(c=>c.route==='class/auto'));

    // 입구 태블릿 화면: 연결 전에는 연결 방법 안내(로그인 칸 없음)
    await page.evaluate(()=>{localStorage.removeItem('academy-kiosk');window.__rotated=0;});
    await page.goto(base+'kiosk.html');
    await page.waitForSelector('.kiosk-pair');
    check(t('태블릿 연결 전: 연결 방법 안내·로그인 칸 없음'),/입구 태블릿 연결/.test(await page.textContent('#kiosk'))&&!(await page.$('#kiosk input')));
    check(t('태블릿 연결 안내 가로 넘침 없음'),await overflow()<=0);
    await shot('입구태블릿-연결안내');
    // 시간이 지난(또는 이미 쓴) 연결 QR
    await page.goto(base+'kiosk.css');
    await page.goto(base+'kiosk.html#b=시연&p='+'e'.repeat(32));
    await page.waitForFunction(()=>/시간이 지났거나/.test(document.getElementById('notice').textContent));
    check(t('지난 연결 QR: 새 QR 안내·연결 안 됨'),await page.isVisible('.kiosk-pair')&&!(await page.evaluate(()=>localStorage.getItem('academy-kiosk'))));
    // 교직원 화면의 연결 QR을 태블릿 카메라로 스캔
    await page.goto(base+'kiosk.css');
    await page.goto(base+'kiosk.html#b=시연&p='+'ab'.repeat(16));
    await page.waitForSelector('.kiosk-qr');
    check(t('연결 QR 스캔 → 바로 출석 QR 표시'),/QR을 스캔하세요/.test(await page.textContent('#kiosk'))&&/시연 입구 태블릿/.test(await page.textContent('.kiosk-foot')));
    await page.waitForTimeout(500);
    check(t('연결 완료 안내가 QR 교체 뒤에도 남음(성공 표시)'),/연결했습니다/.test(await page.textContent('#notice'))&&await page.evaluate(()=>document.getElementById('notice').classList.contains('ok')),await page.textContent('#notice'));
    check(t('연결값은 이 기기에만 저장·주소창의 토큰은 지움'),await page.evaluate(()=>{const v=JSON.parse(localStorage.getItem('academy-kiosk')||'{}');
      return v.branch==='시연'&&v.tablet==='cd'.repeat(16)&&!location.hash&&window.__claimed?.token==='ab'.repeat(16);}));
    check(t('태블릿 접속 시 연결값으로 QR 교체 요청'),await page.evaluate(()=>window.__rotated>=1&&window.__rotatedWith==='cd'.repeat(16)&&window.__watched?.tablet==='cd'.repeat(16)));
    check(t('태블릿 화면 가로 넘침 없음'),await overflow()<=0);
    check(t('태블릿 화면에 로그아웃·버튼 없음(지나가던 학생이 끌 수 없음)'),!(await page.$('.kiosk-foot button'))&&!(await page.$('#logout')));
    await shot('입구태블릿');
    await page.reload();
    await page.waitForSelector('.kiosk-qr');
    check(t('다시 켜도 연결 유지'),/QR을 스캔하세요/.test(await page.textContent('#kiosk')));
    // 이미 연결된 태블릿에서 지난 연결 QR을 스캔: 기존 연결로 계속 표시하고 그 안내가 바로 사라지지 않는다
    await page.goto(base+'kiosk.css');
    await page.goto(base+'kiosk.html#b=시연&p='+'e'.repeat(32));
    await page.waitForSelector('.kiosk-qr');
    await page.waitForTimeout(500);
    check(t('연결된 태블릿에서 지난 연결 QR: 기존 연결 유지·안내 남음'),/시간이 지났거나/.test(await page.textContent('#notice'))&&!(await page.evaluate(()=>document.getElementById('notice').classList.contains('ok')))&&/기존 연결/.test(await page.textContent('#notice'))&&JSON.parse(await page.evaluate(()=>localStorage.getItem('academy-kiosk'))).tablet==='cd'.repeat(16));
    // 다른 탭이 새로 연결해 저장했으면, 이 탭의 연결이 거부돼도 새 연결을 지우지 않고 그 연결로 바꾼다
    await page.evaluate(()=>{localStorage.setItem('academy-kiosk',JSON.stringify({branch:'시연',tablet:'ef'.repeat(16)}));window.__kioskFail(Object.assign(Error('denied'),{code:'permission-denied'}));});
    const adopted=await page.waitForFunction(()=>window.__watched?.tablet==='ef'.repeat(16),null,{timeout:3000}).then(()=>true,()=>false);
    check(t('다른 탭의 새 연결: 지우지 않고 그 연결로 표시'),adopted&&JSON.parse(await page.evaluate(()=>localStorage.getItem('academy-kiosk')||'{}')).tablet==='ef'.repeat(16)&&!(await page.$('.kiosk-pair')));
    await page.evaluate(()=>localStorage.setItem('academy-kiosk',JSON.stringify({branch:'시연',tablet:'cd'.repeat(16)})));
    // 서버 응답이 없으면(와이파이 연결 전) 연결을 지우지 않고 불러오는 중 안내
    await page.evaluate(()=>localStorage.setItem('stub:silent','1'));
    await page.reload();
    await page.waitForTimeout(500);
    check(t('서버 응답 전: 불러오는 중 안내·연결 유지'),/불러오는 중/.test(await page.textContent('#kiosk'))&&!!(await page.evaluate(()=>localStorage.getItem('academy-kiosk'))));
    await page.evaluate(()=>localStorage.removeItem('stub:silent'));
    // QR이 바뀌지 않으면(교체 실패·연결 끊김) 입실 가능 시간이 끝나기 전에 화면에 알린다
    await page.evaluate(()=>localStorage.setItem('stub:every','400'));
    await page.reload();
    await page.waitForSelector('.kiosk-qr');
    const frozen=await page.waitForFunction(()=>/바뀌지 않고 있습니다/.test(document.getElementById('clock')?.textContent||''),null,{timeout:4000}).then(()=>true,()=>false);
    check(t('QR이 바뀌지 않으면 QR 아래에 인터넷 확인 안내'),frozen,await page.textContent('#clock'));
    await page.evaluate(()=>localStorage.removeItem('stub:every'));
    await page.reload();
    await page.waitForSelector('.kiosk-qr');
    // 교직원이 새로 연결해(분실·교체) 이 태블릿의 연결값이 거부되면 끊김 안내
    await page.evaluate(()=>localStorage.setItem('stub:gone','1'));
    await page.reload();
    await page.waitForSelector('.kiosk-pair');
    check(t('연결이 바뀐 태블릿: 끊김 안내·저장값 삭제'),/연결이 끊겼습니다/.test(await page.textContent('#notice'))&&!(await page.evaluate(()=>localStorage.getItem('academy-kiosk'))));
    await page.evaluate(()=>localStorage.removeItem('stub:gone'));

    // 학생: 기억된 반이 없는 폰이 태블릿 QR을 스캔
    const roomId='a'.repeat(40),hash='#code=135790&n=0123456789abcdef';
    await page.evaluate(()=>{localStorage.clear();sessionStorage.clear();});
    await page.goto(base+'student.html?branch=시연&v=2&kiosk=1#code=135790&n=eeeeeeeeeeeeeeee');  // 입력하는 사이 시간이 지나는 QR
    await page.waitForSelector('#login');
    check(t('처음 폰도 태블릿 QR에서 바로 입력'),await page.isVisible('#name')&&(await page.inputValue('#attendance-code'))==='135790'&&/입구 태블릿 QR을 읽었습니다/.test(await page.textContent('#content')));
    await page.fill('#name','가상하나');
    await page.fill('#tail','0000');
    await page.click('#login button[type=submit]');
    await page.waitForFunction(()=>/QR 유효 시간/.test(document.getElementById('notice').textContent));
    check(t('QR 시간 초과 시 입력 내용 보관'),await page.evaluate(()=>JSON.parse(localStorage.getItem('academy-draft:시연')||'null')?.pin==='n:가상하나:0000'));
    // 같은 탭에서 다시 스캔(주소의 #만 바뀜) → 입력 없이 바로 입실
    await Promise.all([page.waitForURL(/room=a{40}/),page.evaluate(()=>{location.hash='code=135790&n=0123456789abcdef';})]);
    const first=await page.evaluate(r=>[JSON.parse(localStorage.getItem('academy-device:시연')||'null'),JSON.parse(sessionStorage.getItem('stub:join')),sessionStorage.getItem('class:'+r),localStorage.getItem('academy-draft:시연')],roomId);
    check(t('다시 스캔하면 바로 입실·내 반 이동·기억'),first[0]?.room===roomId&&first[1].room===''&&first[1].nonce==='0123456789abcdef'&&first[1].pin==='n:가상하나:0000'&&first[3]===null,JSON.stringify(first));
    await page.evaluate(()=>{localStorage.clear();sessionStorage.clear();});
    // 반 링크로 한 번 입실하며 이 폰 기억하기
    await page.goto(base+'kiosk.css');
    await page.goto(base+'student.html?branch=시연&room='+roomId+'&v=2'+hash);
    await page.waitForSelector('#login');
    check(t('태블릿 QR 인증번호 자동 입력'),(await page.inputValue('#attendance-code'))==='135790'&&await page.isChecked('#remember'));
    check(t('입실 화면 가로 넘침 없음'),await overflow()<=0);
    await shot('학생입실');
    check(t('기본 입실은 이름·뒷자리'),await page.isVisible('#name')&&await page.isVisible('#tail')&&!(await page.isVisible('#pin')));
    await page.fill('#name',' 가상 하나 ');
    await page.fill('#tail','0000');
    await page.click('#login button[type=submit]');
    await page.waitForFunction(()=>sessionStorage.getItem('stub:join'));
    const saved=await page.evaluate(()=>[JSON.parse(localStorage.getItem('academy-device:시연')||'null'),JSON.parse(sessionStorage.getItem('stub:join'))]);
    check(t('이 폰 기억하기 저장'),saved[0]?.room===roomId&&saved[0]?.pin==='n:가상하나:0000'&&saved[1].pin==='n:가상하나:0000'&&saved[1].nonce==='0123456789abcdef'&&saved[1].code==='135790',JSON.stringify(saved));
    // 다음 날: 태블릿 QR을 스캔하면 기억된 학생 이름 버튼이 나오고 한 번 누르면 입실(친구 폰을 빌린 경우 엉뚱한 학생으로 바로 입실되지 않게)
    await page.evaluate(()=>sessionStorage.clear());
    await page.goto(base+'kiosk.css');
    await page.goto(base+'student.html?branch=시연&v=2&kiosk=1'+hash);
    await page.waitForSelector('#login');
    await page.waitForTimeout(200);
    const quick=await page.textContent('#login button[type=submit]');
    check(t('기억된 폰: 이름 버튼 표시(자동 입실 안 함)'),/가상하나 학생으로 입실/.test(quick)&&!(await page.isVisible('#name'))&&!(await page.evaluate(()=>sessionStorage.getItem('stub:join'))),quick);
    check(t('기억된 폰 화면 가로 넘침 없음'),await overflow()<=0);
    await shot('학생입실-기억된폰');
    await Promise.all([page.waitForURL(/room=a{40}/),page.click('#login button[type=submit]')]);
    const auto=await page.evaluate(()=>[location.search,JSON.parse(sessionStorage.getItem('stub:join')),location.hash]);
    check(t('이름 버튼 한 번으로 입실·내 반 이동'),auto[0].includes('room='+roomId)&&auto[1].pin==='n:가상하나:0000'&&auto[1].nonce==='0123456789abcdef'&&!auto[2],JSON.stringify(auto));
    // 친구 폰을 빌린 학생: '다른 학생이에요' → 빈 입력 칸, 기억하기 꺼짐(주인 폰의 기억을 덮어쓰지 않음)
    await page.evaluate(()=>sessionStorage.clear());
    await page.goto(base+'kiosk.css');
    await page.goto(base+'student.html?branch=시연&v=2&kiosk=1'+hash);
    await page.waitForSelector('#switch-mode');
    await page.click('#switch-mode');
    check(t('다른 학생이에요: 빈 입력·기억하기 꺼짐'),await page.isVisible('#name')&&(await page.inputValue('#name'))===''&&!(await page.isChecked('#remember'))&&(await page.inputValue('#attendance-code'))==='135790');
    // 다른 학생이 이 폰으로 입실: 기억을 바꾸기 전에 묻고, 취소하면 그대로
    await page.evaluate(()=>sessionStorage.clear());
    await page.goto(base+'kiosk.css');
    await page.goto(base+'student.html?branch=시연&room='+roomId+'&v=2#code=135790');
    await page.waitForSelector('#login');
    await page.fill('#name','가상두리');
    await page.fill('#tail','0001');
    let asked='';
    page.once('dialog',d=>{asked=d.message();d.dismiss();});
    await page.click('#login button[type=submit]');
    await page.waitForSelector('.device-note');
    check(t('다른 학생 입실 시 기억 변경 확인'),/가상 ?하나/.test(asked)&&asked.includes('가상두리')&&await page.evaluate(()=>JSON.parse(localStorage.getItem('academy-device:시연')).pin==='n:가상하나:0000'),asked);
    check(t('결과 화면에 기억된 학생 표시'),/가상 ?하나/.test(await page.textContent('.device-note')));
    await shot('학생결과-기억');
    await page.click('#forget');
    check(t('기억 지우기'),await page.evaluate(()=>localStorage.getItem('academy-device:시연')===null));
    const rememberAgain=()=>page.evaluate(r=>localStorage.setItem('academy-device:시연',JSON.stringify({room:r,pin:'n:가상하나:0000',name:'가상하나',tail:'0000'})),roomId);
    // 기억하기 끄면 지움
    await rememberAgain();
    await page.evaluate(()=>sessionStorage.clear());
    await page.goto(base+'kiosk.css');  // 같은 주소+해시만 바꾸면 새로 열리지 않는다
    await page.goto(base+'student.html?branch=시연&room='+roomId+'&v=2#code=135790');
    await page.waitForSelector('#login');
    await page.uncheck('#remember');
    await page.click('#login button[type=submit]');
    await page.waitForFunction(()=>sessionStorage.getItem('stub:join'));
    check(t('기억하기 끄면 저장 삭제'),await page.evaluate(()=>localStorage.getItem('academy-device:시연')===null));
    // 뒷자리 미등록 학생: 입실번호로 전환(이름으로 기억된 값이 입실번호 칸에 들어가지 않음)
    await rememberAgain();
    await page.evaluate(()=>sessionStorage.clear());
    await page.goto(base+'kiosk.css');
    await page.goto(base+'student.html?branch=시연&room='+roomId+'&v=2#code=135790');
    await page.waitForSelector('#switch-mode');
    await page.click('#switch-mode');
    check(t('입실번호 전환 시 인증번호 유지'),await page.isVisible('#pin')&&!(await page.isVisible('#name'))&&(await page.inputValue('#attendance-code'))==='135790'&&(await page.inputValue('#pin'))==='');
    await page.fill('#pin','P0000');
    await page.click('#login button[type=submit]');
    await page.waitForFunction(()=>sessionStorage.getItem('stub:join'));
    check(t('입실번호로 입실'),await page.evaluate(()=>JSON.parse(sessionStorage.getItem('stub:join')).pin==='P0000'));

    // 반 출석부: 뒷자리 일괄 등록
    await page.goto(base+'class.html');
    await page.waitForSelector('#tail-setting:not([hidden])');
    check(t('뒷자리 등록 현황'),(await page.textContent('#tail-count')).includes('1 / 3명')&&(await page.locator('.no-tail').count())===2);
    check(t('이름·뒷자리 중복 표시'),(await page.textContent('#rows')).includes('이름·뒷자리 중복'));
    // 입실 확인 칸: 이름으로 입실하는 학생에게는 보낼 번호가 없다. 뒷자리가 없으면 그 자리에서 넣고, 입실번호는 꼭 필요한 학생만 본다.
    const cell=id=>page.textContent('#rows button[data-id='+id+']'),noted=x=>page.waitForFunction(x=>document.getElementById('notice').textContent.includes(x),x);
    const ask=async id=>{await page.click('#rows button[data-id='+id+']');await page.waitForSelector('#code[open]');return (await page.innerText('#code')).replace(/\s+/g,' ');};
    const shut=()=>page.click('#code form[method=dialog] button'),closed=()=>page.waitForFunction(()=>!document.getElementById('code').open);
    check(t('입실 확인 칸: 상태별 단추'),(await Promise.all(['S0001','S0002','S0003'].map(cell))).join()==='뒷자리 수정,뒷자리 넣기,입실번호 보기');
    let box=await ask('S0001');
    check(t('입실 확인: 이름으로 입실하는 학생은 뒷자리만 보이고 보낼 번호가 없음'),(await page.inputValue('#tail-one-value'))==='0001'&&/따로 보낼 번호는 없습니다/.test(box)&&!(await page.isVisible('#pin-box'))&&!(await page.textContent('#pin')),box);
    await shut();await closed();
    box=await ask('S0003');
    check(t('입실 확인: 이름·뒷자리가 겹치면 이유와 입실번호'),/같은 학생이 또 있어/.test(box)&&/이 학생에게만/.test(box)&&await page.isVisible('#pin')&&(await page.textContent('#pin'))==='p00000000002',box);
    await shut();await closed();
    box=await ask('S0002');
    check(t('입실 확인: 뒷자리가 없으면 바로 적음(입실번호는 접어 둠)'),(await page.evaluate(()=>document.activeElement.id))==='tail-one-value'&&!(await page.isVisible('#pin'))&&/따로 보낼 번호는 없습니다/.test(box),box);
    check(t('입실 확인 창이 화면 안에 들어옴'),await overflow()<=0&&await page.evaluate(()=>{const r=document.getElementById('code').getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.bottom<=innerHeight;}));
    await shot('반출석부-뒷자리넣기');
    await page.click('#pin-box summary');check(t('입실 확인: 번호를 알 수 없는 학생은 입실번호를 펼쳐 봄'),await page.isVisible('#pin')&&(await page.textContent('#pin'))==='p00000000001');
    await page.fill('#tail-one-value','12');await page.keyboard.press('Enter');await page.waitForFunction(()=>/뒷 4자리를 확인/.test(document.getElementById('pin-tail').textContent));
    check(t('입실 확인: 잘못 적으면 창 안에서 알림'),await page.isVisible('#tail-one-value')&&await page.isEnabled('#tail-one button'));
    await page.fill('#tail-one-value','000-0000-0002');await page.keyboard.press('Enter');await closed();await noted('다음 출석부터 이름과 이 4자리로');
    check(t('입실 확인: 이미 입실한 학생은 오늘 기록 그대로, 다음 출석부터'),(await cell('S0002'))==='뒷자리 수정'&&/다음 출석부터 이름/.test(await page.textContent('#rows'))&&(await page.textContent('#tail-count')).includes('1 / 3명')&&!/뒷자리 없음/.test(await page.textContent('#tail-count')));
    // 아직 입실하지 않은 학생: 넣는 즉시 이름과 뒷자리로 입실
    await page.evaluate(()=>{localStorage.setItem('stub:absent','1');localStorage.removeItem('stub:calls');});await page.reload();await page.waitForSelector('#tail-setting:not([hidden])');
    check(t('뒷자리 없는 학생 수'),/1 \/ 3명 · 뒷자리 없음 1명/.test(await page.textContent('#tail-count')),await page.textContent('#tail-count'));
    await ask('S0002');await page.fill('#tail-one-value','0002');await page.click('#tail-one button');await closed();await noted('이제 이름과 이 4자리로 입실합니다');
    const put=(await page.evaluate(()=>JSON.parse(localStorage.getItem('stub:calls')||'[]'))).filter(c=>c.route==='student').map(c=>c.body);
    check(t('입실 확인: 뒷자리를 넣으면 바로 이름으로 입실'),JSON.stringify(put)===JSON.stringify([{student:'S0002',action:'tail',tail:'0002'}])&&(await cell('S0002'))==='뒷자리 수정'&&(await page.textContent('#tail-count')).includes('2 / 3명'),JSON.stringify(put));
    await ask('S0002');await page.click('#tail-one button');await closed();
    check(t('입실 확인: 그대로 저장하면 다시 보내지 않음'),(await page.evaluate(()=>JSON.parse(localStorage.getItem('stub:calls')))).filter(c=>c.route==='student').length===1);
    await page.evaluate(()=>localStorage.setItem('stub:today-fail','1'));await ask('S0003');await page.fill('#tail-one-value','0009');await page.click('#tail-one button');await closed();await noted('오늘 수업에는 적용하지 못했습니다: 오전반 · 가상 사유');
    check(t('입실 확인: 겹치던 번호를 고치면 입실번호가 필요 없음'),(await cell('S0003'))==='뒷자리 수정'&&(await page.locator('.no-tail').count())===0);
    await page.evaluate(()=>{localStorage.removeItem('stub:today-fail');localStorage.removeItem('stub:absent');});await page.goto(base+'class.html');await page.waitForSelector('#tail-setting:not([hidden])');
    // 뒷자리가 없는 학생이 여럿이면 한 명씩 넣지 않는다: 입실 확인 창에서 바로 한 번에 넣기로 이어지고, 배치상담 명단에서 번호를 찾아 채운다(저장은 직원이 보고 한다)
    const result=x=>page.waitForFunction(x=>document.getElementById('tail-result').textContent.includes(x),x).then(()=>page.textContent('#tail-result'));
    await ask('S0002');check(t('입실 확인: 한 명만 없으면 한 번에 넣기를 권하지 않음'),!(await page.isVisible('#tail-many')));await shut();await closed();
    await page.evaluate(async()=>{await Academy.api('/api/student',{student:'S0003',action:'tail',tail:''});dispatchEvent(new Event('academy-changed'));});
    await page.waitForFunction(()=>/뒷자리 없음 2명/.test(document.getElementById('tail-count').textContent));
    await ask('S0003');check(t('입실 확인: 여럿이면 한 번에 넣기'),(await page.innerText('#tail-many'))==='뒷자리 없는 2명 한 번에 넣기');
    await page.click('#tail-many');await closed();let told=await result('1명을 찾아 채웠습니다');
    check(t('배치상담 명단에서 찾기: 채우고 저장은 하지 않음'),(await page.inputValue('#tail-text'))==='가상두리 0002'&&/맞는지 보고 \[이 명단 저장\]/.test(told)&&/명단에 번호가 없음: 가상세찌/.test(told)&&!(await page.evaluate(()=>localStorage.getItem('stub:tails'))),told);
    check(t('배치상담 명단에서 찾기: 결과가 화면 안에 보이고 넘치지 않음'),await overflow()<=0&&await page.evaluate(()=>{const r=document.getElementById('tail-result').getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight;}));
    await shot('반출석부-뒷자리찾기');
    await page.fill('#tail-text','가상 두리 000-0000-0009');await page.click('#tail-find');await result('이미 위 칸에');
    check(t('배치상담 명단에서 찾기: 직접 적어 둔 번호를 바꾸지 않음'),(await page.inputValue('#tail-text'))==='가상 두리 000-0000-0009');
    // 찾는 동안 날짜를 바꿔도(같은 반) 채우고, 저장하는 동안 더 적은 줄은 지우지 않는다
    const slow=route=>page.evaluate(route=>{const real=window.api;window.api=async(p,d)=>{if(p==='/api/'+route){window.api=real;await new Promise(done=>window.go=done);}return real(p,d);};},route),go=()=>page.evaluate(()=>window.go());
    await page.fill('#tail-text','');await slow('roster-tails');await page.click('#tail-find');const today=await page.inputValue('#date');await page.fill('#date','2026-01-05');await page.waitForFunction(()=>document.getElementById('open').hidden);await go();await result('1명을 찾아');
    check(t('배치상담 명단에서 찾기: 찾는 동안 날짜를 바꿔도 멈추지 않음'),(await page.inputValue('#tail-text'))==='가상두리 0002');await page.fill('#date',today);await page.waitForFunction(()=>!document.getElementById('open').hidden);
    await page.fill('#tail-text','없는이름 0009');await slow('tails');await page.click('#save-tails');await page.fill('#tail-text','없는이름 0009\n가상세찌 0007');await go();await result('입실 확인 0명 저장');
    check(t('뒷자리 일괄 저장: 저장하는 동안 더 적은 줄은 남음'),(await page.inputValue('#tail-text'))==='없는이름 0009\n가상세찌 0007');
    // 다른 반으로 옮기면 찾아 채운 줄은 지운다(이름이 같은 다른 학생에게 저장되지 않게). 직접 적은 줄은 남긴다.
    await page.fill('#tail-text','없는이름 0009');await page.click('#tail-find');await result('1명을 찾아');const both=await page.inputValue('#tail-text');
    await page.evaluate(()=>{const s=document.getElementById('classroom');s.insertAdjacentHTML('beforeend','<option>가상다른반</option>');s.value='가상다른반';s.dispatchEvent(new Event('change'));});
    await page.waitForFunction(()=>!document.getElementById('tail-result').textContent);
    check(t('배치상담 명단에서 찾기: 다른 반으로 옮기면 채운 줄만 지움'),both==='없는이름 0009\n가상두리 0002'&&(await page.inputValue('#tail-text'))==='없는이름 0009',both+' → '+await page.inputValue('#tail-text'));
    await page.evaluate(()=>{const s=document.getElementById('classroom');s.selectedIndex=0;s.dispatchEvent(new Event('change'));});await page.waitForFunction(()=>/뒷자리 없음 2명/.test(document.getElementById('tail-count').textContent));
    await page.evaluate(()=>localStorage.setItem('stub:directory','down'));await page.click('#tail-find');await result('준비되지 않았습니다');
    check(t('배치상담 명단에서 찾기: 실패하면 그 자리에서 알리고 다시 누를 수 있음'),await page.isEnabled('#tail-find'));
    await page.evaluate(()=>localStorage.removeItem('stub:directory'));await page.reload();await page.waitForSelector('#tail-setting:not([hidden])');
    await page.click('#tail-setting summary');
    // 엑셀 파일로 불러오기: 제목 줄 아래 머리글, 보호자 번호 열은 건너뜀, 숫자 셀(앞자리 0 빠짐)도 끝 4자리
    await page.setInputFiles('#tail-file',{name:'명단.xlsx',mimeType:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      buffer:xlsx([['오전반 명단'],['학생번호','이름','보호자 연락처','휴대폰'],['S0001','가상하나','000-0000-9999','000-0000-0000'],['S0002','가상 두리','000-0000-9998',1000000001],['S0003','가상세찌','','']])});
    await page.waitForFunction(()=>document.getElementById('tail-text').value);
    const fromXlsx=await page.inputValue('#tail-text');
    check(t('엑셀 파일 불러오기'),fromXlsx==='가상하나 0000\n가상 두리 0001',JSON.stringify(fromXlsx));
    check(t('엑셀 번호 없는 학생 안내'),/2명을 읽었습니다/.test(await page.textContent('#tail-result'))&&/건너뜀: 가상세찌/.test(await page.textContent('#tail-result')));
    check(t('엑셀: 읽은 열 이름 안내'),/"휴대폰" 열에서/.test(await page.textContent('#tail-result')));
    // 보호자 번호 열만 있거나 번호 열이 여럿이면 추측하지 않는다
    await page.setInputFiles('#tail-file',{name:'보호자.xlsx',mimeType:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      buffer:xlsx([['이름','어머니 휴대폰'],['가상하나','000-0000-7777']])});
    await page.waitForFunction(()=>/학생 본인 전화번호 열/.test(document.getElementById('tail-result').textContent));
    check(t('엑셀: 보호자 번호만 있으면 거부'),(await page.inputValue('#tail-text'))===fromXlsx);
    await page.setInputFiles('#tail-file',{name:'여러열.xlsx',mimeType:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      buffer:xlsx([['이름','휴대폰','연락처2'],['가상하나','000-0000-7777','000-0000-6666']])});
    await page.waitForFunction(()=>/전화번호 열이 여러 개/.test(document.getElementById('tail-result').textContent));
    check(t('엑셀: 번호 열이 여럿이면 거부'),(await page.inputValue('#tail-text'))===fromXlsx);
    // 머리글 없는 CSV(BOM)
    await page.setInputFiles('#tail-file',{name:'명단.csv',mimeType:'text/csv',buffer:Buffer.from('\uFEFF가상하나,"000-0000-0002"\r\n가상두리,000-0000-0003\r\n')});
    await page.waitForFunction(()=>document.getElementById('tail-text').value.includes('0002'));
    check(t('CSV 파일 불러오기(머리글 없음)'),(await page.inputValue('#tail-text'))==='가상하나 0002\n가상두리 0003');
    await page.setInputFiles('#tail-file',{name:'old.xls',mimeType:'application/vnd.ms-excel',buffer:Buffer.from('x')});
    await page.waitForFunction(()=>/xlsx/.test(document.getElementById('tail-result').textContent));
    check(t('구형 xls 안내'),/다른 이름으로 저장/.test(await page.textContent('#tail-result')));
    await page.fill('#tail-text','가상두리 000-0000-0001\n없는이름 0002\n가상세찌');
    await page.click('#save-tails');
    await page.waitForFunction(()=>/입실 확인/.test(document.getElementById('tail-result').textContent));
    const tailNote=await page.textContent('#tail-result');
    check(t('뒷자리 일괄 저장 결과'),tailNote.includes('반에 없는 이름: 없는이름')&&tailNote.includes('번호를 읽지 못한 줄: 가상세찌')&&tailNote.includes('이름·뒷자리가 같아 입실번호로 입실: 가상세찌'),tailNote);
    const sent=await page.evaluate(()=>JSON.parse(localStorage.getItem('stub:tails')||'null'));
    check(t('뒷자리 일괄 요청'),sent?.classroom==='오전반'&&sent.text.includes('가상두리'));
    check(t('반 출석부 가로 넘침 없음(등록 열림)'),await overflow()<=0);
    await shot('반출석부-뒷자리');

    // ── 학생 명부: 표·여러 명 선택·명단 불러오기
    {
    const calls=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('stub:calls')||'[]'));
    const last=async route=>(await calls()).filter(c=>c.route===route).at(-1)?.body;
    const said=text=>page.waitForFunction(t=>document.getElementById('feedback').textContent.includes(t),text);
    const openRoster=async()=>{await page.goto(base);await page.waitForSelector('#classLinks a');await page.click('#goStudents');await page.waitForSelector('.roster table');};
    await openRoster();
    check(t('명부: 재원생 표'),(await page.locator('.roster tbody tr').count())===3&&/재원 3/.test(await page.textContent('.roster-bar')));
    check(t('명부: 이번 달 출석률·결석'),/%/.test(await page.textContent('.roster tbody tr:nth-child(1)')));
    check(t('명부: 뒷자리 없는 학생 표시'),/미등록/.test(await page.textContent('.roster tr:has([data-pick=S0002])')));
    await page.check('#roster-all');
    check(t('명부: 모두 고르기'),/3명 선택/.test(await page.textContent('.roster-pick')));
    await page.uncheck('[data-pick=S0001]');await page.uncheck('[data-pick=S0003]');
    await page.click('[data-roster=move]');await said('옮길 반');
    await page.fill('#roster-to','오후');
    await page.evaluate(()=>window.dispatchEvent(new Event('academy-changed')));await page.waitForTimeout(120);
    check(t('명부: 반을 적는 동안 다시 그리지 않음'),await page.evaluate(()=>document.activeElement?.id==='roster-to'&&document.activeElement.value==='오후'));
    await page.fill('#roster-to','오후반');await page.click('[data-roster=move]');await said('오후반으로 옮겼습니다');
    check(t('명부: 고른 학생만 반 이동'),JSON.stringify((await last('roster-move')).ids)==='["S0002"]'&&/오늘 이미 연 수업에도/.test(await page.textContent('#feedback')));
    check(t('명부: 저장 뒤 선택 해제'),!(await page.isVisible('.roster-pick')));
    await page.check('[data-pick=S0003]');await page.click('.roster-pick [data-state=퇴원]');
    check(t('퇴원: 확인 안내'),/가상세찌.*기록은 그대로/.test(await page.textContent('#dialogbody')));
    await page.fill('#leave-reason','가상 사유');await page.click('[data-roster=leave-go]');await said('퇴원 처리했습니다');
    check(t('퇴원: 재원 표에서 빠짐'),(await page.locator('.roster tbody tr').count())===2);
    await page.click('[data-group-of="휴원·퇴원"]');
    check(t('퇴원: 휴원·퇴원 목록에 날짜와 사유'),/가상세찌[\s\S]*퇴원[\s\S]*가상 사유/.test(await page.textContent('.roster tbody')));
    check(t('퇴원: 왼쪽 목록은 이름으로 찾을 때만'),!/가상세찌/.test(await page.textContent('#list')));
    await page.fill('#search','세찌');check(t('퇴원: 이름으로 찾기'),/가상세찌/.test(await page.textContent('#list')));
    await page.click('.roster-name');await page.waitForSelector('#enroll');
    check(t('퇴원 학생 상세: 다시 등록'),/마지막 반 오전반/.test(await page.textContent('#panel .readonly'))&&/다시 등록/.test(await page.textContent('#enroll button'))&&!(await page.isVisible('#att')));
    await page.click('#enroll button');await said('학생 기록을 저장했습니다');
    await page.waitForSelector('#att');check(t('다시 등록 → 출결 입력 가능'),await page.isVisible('#att'));
    check(t('명부 가로 넘침 없음'),await overflow()<=0);
    await openRoster();await shot('명부');

    // 명단 불러오기: 엑셀 → 저장 전 확인 → 저장
    await page.click('#profile [data-roster=import]');
    await page.click('[data-roster=check]');await page.waitForFunction(()=>/엑셀 파일을 고르거나/.test(document.getElementById('import-note').textContent));
    check(t('불러오기: 빈 입력 안내가 창 안에 보임'),await page.isVisible('#import-note'));
    await page.setInputFiles('#import-file',{name:'재원생.xlsx',mimeType:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      buffer:xlsx([['가상 재원생 명단'],['번호','이름','수강반','학생 휴대폰','보호자 연락처'],[1,'가상하나','오전반','000-0000-0001','000-0000-9999'],[2,'가상두리','오후반',2220002,''],[3,'가상넷','오후반','000-0000-0004',''],[4,'가상 넷','오후반','000-0000-0004',''],[5,'가상일곱','','000-0000-0007','']])});
    const noted=text=>page.waitForFunction(x=>(document.getElementById('import-note')?.textContent||'').includes(x),text);
    await page.click('[data-roster=check]');await noted('반이 없는 학생이 1명');
    check(t('불러오기: 반이 없으면 물어봄'),await page.isVisible('#import-room'));
    await page.fill('#import-room','새벽반');await page.click('[data-roster=check]');await page.waitForSelector('.roster-preview');
    const sum=await page.textContent('.roster-sum'),table=await page.textContent('.roster-preview');
    check(t('불러오기: 학생으로 읽지 않은 줄을 알림'),/읽지 않은 줄 1개: 가상 재원생 명단$/.test(await page.textContent('#import-others')));
    check(t('불러오기: 할 일 요약'),/확인 필요 1/.test(sum)&&/새 학생 2/.test(sum)&&/정보 추가 1/.test(sum)&&/건너뜀 1/.test(sum),sum);
    check(t('불러오기: 배치상담 연결과 중복 안내'),/배치상담 연결/.test(table)&&/명단에 두 번 있음/.test(table),table.slice(0,300));
    check(t('불러오기: 확인 필요한 학생은 빼고 저장한다고 알림'),/3명 저장/.test(await page.textContent('[data-roster=save]'))&&/확인 필요 1명은 저장하지 않습니다/.test(await page.textContent('.roster-go')));
    await page.selectOption('[data-choose="2"]',{label:'같은 학생: 가상두리 · 뒷자리 없음 · 오전반'});
    check(t('불러오기: 같은 학생으로 고르면 반 이동'),/오전반 → 오후반 · 뒷자리 등록/.test(await page.textContent('.roster-preview'))&&/4명 저장/.test(await page.textContent('[data-roster=save]')));
    check(t('불러오기: 명단에 없는 재원생'),/이 명단에 없는 재원생 1명/.test(await page.textContent('.roster-missing')));
    check(t('불러오기 창 가로 넘침 없음'),await page.evaluate(()=>{const d=document.getElementById('dialog');return d.scrollWidth-d.clientWidth;})<=0);
    await shot('명단-저장전확인');
    await page.click('[data-roster=save]');await said('새 학생 2명 · 반 이동·등록 1명 · 정보 추가 1명을 저장했습니다');
    const list=(await last('roster-save')).rows;
    check(t('불러오기: 뒷 4자리만 보냄 · 보호자 번호 안 씀'),list.length===4&&list.every(r=>/^\d{4}$/.test(r.tail))&&!JSON.stringify(list).includes('9999'),JSON.stringify(list));
    check(t('불러오기: 새 반까지 표에 보임'),/새벽반/.test(await page.textContent('.roster tbody')));
    // 옛 명단에 이관한 학생이 남아 있으면 건너뛰고 알린다
    await page.click('#profile [data-roster=import]');await page.fill('#import-text','가상이관 000-0000-0088 오전반');await page.click('[data-roster=check]');await page.waitForSelector('.roster-preview');
    await page.evaluate(()=>localStorage.setItem('stub:kiosk','1'));   // 태블릿 분원은 저장한 뒤 오늘 출석도 연다
    await page.click('[data-roster=save]');await said('오늘 출석도 열었습니다: 오전반');
    check(t('불러오기: 이관한 학생을 건너뛴 안내가 출석 안내에 덮이지 않음'),/이관된 학생은 건너뛰었습니다: 가상이관/.test(await page.textContent('#feedback')));
    await page.evaluate(()=>localStorage.setItem('stub:kiosk','0'));
    // 이름만 같은 학생은 직원이 고른다
    await page.click('#profile [data-roster=import]');await page.fill('#import-text','가상두리\t\t오후반\n가상하나 000-0000-0099 오전반');await page.click('[data-roster=check]');await page.waitForSelector('.roster-preview');
    check(t('불러오기: 이름만 같으면 확인 필요'),/확인 필요 1/.test(await page.textContent('.roster-sum'))&&/뒷자리가 다른 학생이 있습니다/.test(await page.textContent('.roster-preview')),await page.textContent('.roster-sum'));
    await page.selectOption('[data-choose="2"]',{label:'같은 학생: 가상하나 · 끝 0001 · 오전반'});
    check(t('불러오기: 같은 학생으로 고르면 뒷자리 변경'),/뒷자리 0001 → 0099/.test(await page.textContent('.roster-preview')));
    await page.click('#dialog .cross');
    // 배치상담 명단
    await page.click('#profile [data-roster=import]');await page.click('[data-source=placement]');await page.waitForSelector('.roster-directory');
    check(t('배치상담 명단: 연결되지 않은 학생만'),!/가상넷/.test(await page.textContent('.roster-directory'))&&/가상다섯/.test(await page.textContent('.roster-directory')));
    await page.fill('#directory-find','다섯');await page.check('#directory-all');await page.fill('#import-room','오후반');await page.click('[data-roster=check-directory]');await page.waitForSelector('.roster-preview');
    await page.click('[data-roster=save]');await said('새 학생 1명을 저장했습니다');
    check(t('배치상담 명단: 찾은 학생만 등록 · 연결 번호'),(await last('roster-save')).rows.length===1&&(await last('roster-save')).rows[0].placement==='3'.repeat(64));

    // ── 숨기기(그만둔 학생 · 모든 직원)와 완전 삭제(본부 계정만)
    {
    const names=async()=>(await page.locator('.roster-name b').allTextContents()).join(),bar=()=>page.textContent('.roster-bar'),chip=page.locator('[data-group-of="숨김"]');
    await openRoster();check(t('숨김: 숨긴 학생이 없으면 목록 단추도 없음'),!(await chip.count()));
    await page.check('[data-pick=S0003]');await page.click('.roster-pick [data-roster=hide]');
    check(t('숨기기: 다니는 학생이면 퇴원 처리까지 한다고 먼저 알림'),/기록은 그대로 남고/.test(await page.textContent('#dialogbody'))&&/퇴원 처리도 함께 합니다: 가상세찌/.test(await page.textContent('#dialogbody'))&&!(await calls()).some(c=>c.route==='roster-hide'));
    await page.fill('#hide-reason','가상 진로 변경');await shot('명부-숨기기');await page.click('[data-roster=hide-go]');await said('1명을 숨겼습니다');
    check(t('숨기기: 재원·퇴원·전체 어디에도 나오지 않고 숨김에만'),/재원 2[^]*휴원·퇴원 0[^]*전체 2[^]*숨김 1/.test(await bar())&&JSON.stringify((await last('roster-hide')))===JSON.stringify({branch:'시연',ids:['S0003'],reason:'가상 진로 변경',quitting:['S0003']}),await bar());
    check(t('숨기기: 저장 뒤 선택 해제 · 창 닫힘'),!(await page.isVisible('.roster-pick'))&&!(await page.evaluate(()=>document.getElementById('dialog').open)));
    await page.fill('#search','세찌');check(t('숨긴 학생을 찾으면 목록에는 없고 어디 있는지 알려 줌'),!(await page.locator('#list [data-person]').count())&&/숨긴 학생 중에 1명/.test(await page.textContent('#list')));
    await page.click('#list [data-roster=hidden]');await page.waitForSelector('.roster[data-group="숨김"] table');
    check(t('숨김 목록: 숨긴 날과 사유'),await names()==='가상세찌'&&/퇴원[^]*오전반[^]*가상 진로 변경/.test(await page.textContent('.roster tbody')));
    await page.check('[data-pick=S0003]');const pick=await page.textContent('.roster-pick');
    check(t('숨김 목록: 되돌리기와 다시 등록만 · 분원 계정에는 삭제가 없음'),/숨김 해제/.test(pick)&&/다시 등록/.test(pick)&&!/완전히 삭제|숨기기|휴원|퇴원/.test(pick),pick);
    check(t('숨김 목록 가로 넘침 없음'),await overflow()<=0);await shot('명부-숨김');
    // 할 일이 다르므로 숨긴 학생과 다니는 학생은 함께 골라지지 않는다(고른 채 목록을 바꿔도 따라오지 않음)
    await page.click('[data-group-of="재원"]');await page.waitForSelector('.roster[data-group="재원"]');const carried=await page.isVisible('.roster-pick');
    await page.fill('#search','');await page.locator('[data-pick]').first().check();const chosen=await page.textContent('.roster-pick');await page.click('[data-group-of="숨김"]');await page.waitForSelector('.roster[data-group="숨김"] table');
    check(t('숨김 목록과 다른 목록을 오가면 앞에서 고른 학생은 풀림'),!carried&&/1명 선택/.test(chosen)&&!(await page.isVisible('.roster-pick')));await page.fill('#search','세찌');
    await page.click('.roster-name');await page.waitForSelector('.hidden-student');
    check(t('숨긴 학생 상세: 안내와 되돌리기 · 분원 계정에는 삭제가 없음'),/숨김/.test(await page.textContent('#profile'))&&await page.isVisible('[data-roster=unhide-one]')&&!(await page.locator('[data-roster=erase-one]').count())&&await overflow()<=0);await shot('학생-숨김');
    await page.click('[data-roster=unhide-one]');await said('숨김을 풀었습니다');await page.waitForSelector('.hidden-student',{state:'detached'});
    check(t('숨김 해제: 상태는 바꾸지 않음'),/퇴원/.test(await page.textContent('#profile .pill'))&&(await last('roster-unhide')).ids.join()==='S0003');
    await page.click('summary:has-text("그만둔 학생 숨기기")');await page.click('[data-roster=hide-one]');await said('1명을 숨겼습니다');await page.waitForSelector('.hidden-student');
    check(t('이미 퇴원한 학생은 묻지 않고 숨김'),!(await page.evaluate(()=>document.getElementById('dialog').open)));
    // 업무 홈의 학생 찾기에서도 숨김 목록으로 간다
    await page.click('#goHome');await page.fill('#quickStudent','가상세');check(t('업무 홈 찾기: 숨긴 학생은 안내만'),!(await page.locator('#quickMatches [data-person]').count())&&/숨긴 학생 중에 1명/.test(await page.textContent('#quickMatches')));
    await page.click('#quickMatches [data-roster=hidden]');await page.waitForSelector('.roster[data-group="숨김"] table');check(t('업무 홈 찾기 → 숨김 목록: 적은 이름 그대로'),await names()==='가상세찌'&&(await page.inputValue('#search'))==='가상세');
    await page.fill('#search','');await page.check('[data-pick=S0003]');await page.fill('#roster-to','오전반');await page.click('.roster-pick [data-roster=move]');await said('오전반으로 옮겼습니다');
    await page.click('[data-group-of="재원"]');check(t('숨긴 학생을 다시 등록하면 재원으로 · 숨김 단추도 사라짐'),/재원 3/.test(await bar())&&!(await chip.count()));
    // 상담만 한 학생: 묻지 않고 숨기고, 연락할 학생에서도 빠진다
    await page.evaluate(()=>localStorage.setItem('stub:leads','1'));await openRoster();await page.click('[data-group-of="상담"]');await page.check('[data-pick=L1]');await page.click('.roster-pick [data-roster=hide]');await said('1명을 숨겼습니다');
    check(t('상담 학생 숨기기: 상담 목록에서 빠짐(진행 상태로 걸러도)'),!/가상봄/.test(await names())&&await page.selectOption('#roster-phase','등록 예정').then(async()=>!/가상봄/.test(await page.textContent('.roster-list'))));
    await page.click('#goHome');await page.waitForSelector('#consultCard li');check(t('상담 학생 숨기기: 연락할 학생에서 빠짐'),(await page.locator('#consultCard li b').allTextContents()).join()==='가상여름');
    await page.evaluate(()=>localStorage.removeItem('stub:leads'));
    // 본부: 분원을 고르면 여러 명을, 학생 상세에서 한 명을 지운다. '삭제'라고 적어야 눌린다
    await page.evaluate(()=>{sessionStorage.setItem('stub:role','hq');localStorage.setItem('stub:hidden','S0002,S0003');});await openRoster();await page.click('[data-group-of="숨김"]');
    check(t('본부 전 분원: 고르기 대신 분원을 고르라고 안내'),!(await page.locator('.roster [data-pick]').count())&&/되돌리거나 삭제할 수 있습니다/.test(await page.textContent('.roster-list')));
    await page.selectOption('#scope','시연');await page.check('[data-pick=S0003]');await page.click('.roster-pick [data-roster=erase]');
    check(t('완전히 삭제: 이름과 되돌릴 수 없음을 알림 · 아직 누를 수 없음'),/가상세찌/.test(await page.textContent('#dialogbody'))&&/되돌릴 수 없습니다/.test(await page.textContent('#dialogbody'))&&await page.isDisabled('[data-roster=erase-go]'));
    await page.fill('#erase-word','지움');const early=await page.isDisabled('[data-roster=erase-go]');await page.fill('#erase-word','삭제');
    check(t("완전히 삭제: '삭제'라고 적어야 누를 수 있음"),early&&await page.isEnabled('[data-roster=erase-go]')&&await overflow()<=0);await shot('명부-완전삭제');
    await page.click('[data-roster=erase-go]');await said('1명의 기록을 완전히 삭제했습니다');check(t('완전히 삭제: 고른 학생만'),await names()==='가상두리'&&JSON.stringify(await last('roster-erase'))===JSON.stringify({branch:'시연',ids:['S0003']}));
    await page.evaluate(()=>people.find(p=>p.id==='S0002').applications.push({id:'a',school:'가상갑대',department:'가상경영',track:'일반',year:2027,state:'합격',revision:1}));
    await page.click('.roster-name');await page.click('[data-roster=erase-one]');check(t('완전히 삭제: 합격 기록이 있으면 취합에서도 빠진다고 알림'),/합격 기록이 있는 학생이 있습니다: 가상두리/.test(await page.textContent('#dialogbody')));
    await page.fill('#erase-word','삭제');await page.click('[data-roster=erase-go]');await said('완전히 삭제했습니다');await page.waitForSelector('.roster');check(t('완전히 삭제: 열어 둔 학생을 지우면 명부로 돌아감'),!(await page.locator('.hidden-student').count())&&!/가상두리/.test(await page.textContent('#list')));
    // 여러 명을 지우다 멈추면 무엇이 지워졌는지 알리고, 같은 창에서 남은 학생만 다시 지운다
    await openRoster();await page.selectOption('#scope','시연');await page.click('[data-group-of="숨김"]');await page.check('#roster-all');await page.click('.roster-pick [data-roster=erase]');
    const word=async()=>{await page.fill('#erase-word','삭제');await page.click('[data-roster=erase-go]');},stop=n=>page.evaluate(n=>localStorage.setItem('stub:erase',n),n),inDialog=text=>page.waitForFunction(t=>document.getElementById('import-note')?.textContent.includes(t),text);
    await stop('0');await word();await inDialog('연결이 끊겼습니다');
    check(t('완전히 삭제: 한 명도 지우지 못했으면 그대로 두고 이유만 알림'),!/삭제했고/.test(await page.textContent('#dialogbody'))&&/2명 완전히 삭제/.test(await page.textContent('[data-roster=erase-go]'))&&(await page.inputValue('#erase-word'))==='삭제'&&await page.isEnabled('[data-roster=erase-go]'));
    await stop('1');await page.click('[data-roster=erase-go]');await inDialog('앞의 1명은 삭제했고');
    check(t('완전히 삭제: 일부만 지웠으면 남은 학생으로 다시 물음'),/가상세찌/.test(await page.textContent('#dialogbody'))&&!/가상두리/.test(await page.textContent('#dialogbody'))&&/1명 완전히 삭제/.test(await page.textContent('[data-roster=erase-go]'))&&await page.isDisabled('[data-roster=erase-go]'));
    await word();await said('1명의 기록을 완전히 삭제했습니다');check(t('완전히 삭제: 이어서 남은 학생만'),JSON.stringify((await last('roster-erase')).ids)==='["S0003"]'&&!(await page.evaluate(()=>document.getElementById('dialog').open)));
    await page.evaluate(()=>{sessionStorage.removeItem('stub:role');localStorage.removeItem('stub:hidden');});
    // 숨기려는 사이 다른 PC가 다시 등록한 학생을 알리지 않고 퇴원시키지 않는다
    const other=(steps,tell=true)=>page.evaluate(async([steps,tell])=>{  // 다른 PC의 저장. tell이 거짓이면 이 PC의 명단에는 아직 오지 않는다
      const role=sessionStorage.getItem('stub:role')||'staff';if(!tell)people=structuredClone(people);
      for(const [route,body] of steps){if(route==='roster-erase')sessionStorage.setItem('stub:role','hq');await api(route,{branch:'시연',...body});sessionStorage.setItem('stub:role',role);}
      if(tell)window.dispatchEvent(new Event('academy-changed'));},[steps,tell]);
    const left=['roster-leave',{ids:['S0003'],state:'퇴원',reason:''}],back=['roster-move',{ids:['S0003'],classroom:'오전반'}],hides=async()=>(await calls()).filter(c=>c.route==='roster-hide').length;
    await openRoster();await other([left]);await page.click('[data-group-of="전체"]');await page.waitForSelector('[data-pick=S0003]');await page.check('[data-pick=S0002]');await page.check('[data-pick=S0003]');await page.click('.roster-pick [data-roster=hide]');
    const first=await page.textContent('#dialogbody'),before=await hides();await page.fill('#hide-reason','가상 사유');await other([back]);await page.click('[data-roster=hide-go]');await inDialog('명단이 바뀌었습니다');
    check(t('숨기기: 그사이 다시 등록한 학생이 있으면 저장하지 않고 다시 물음'),/1명은 퇴원 처리도 함께 합니다: 가상두리/.test(first)&&/2명은 퇴원 처리도 함께 합니다: 가상두리, 가상세찌/.test(await page.textContent('#dialogbody'))&&(await page.inputValue('#hide-reason'))==='가상 사유'&&await hides()===before);
    await page.click('[data-roster=hide-go]');await said('2명을 숨겼습니다');check(t('숨기기: 다시 확인하면 두 명 모두'),JSON.stringify(await last('roster-hide'))===JSON.stringify({branch:'시연',ids:['S0002','S0003'],reason:'가상 사유',quitting:['S0002','S0003']}));
    await openRoster();await other([left]);await page.click('[data-group-of="전체"]');await page.waitForSelector('[data-pick=S0003]');await page.check('[data-pick=S0003]');await other([back],false);await page.click('.roster-pick [data-roster=hide]');await inDialog('지금 재원 중이라');
    check(t('숨기기: 이 PC의 명단이 늦었으면 서버가 막고 다시 물음'),/1명은 퇴원 처리도 함께 합니다: 가상세찌/.test(await page.textContent('#dialogbody'))&&await page.evaluate(async()=>(await api('students')).every(p=>p.status==='등록')));
    await page.click('#dialog .cross');
    // 배치상담 명단: 그만둔 학생은 접어 두고, 모두 고르기에 넣지 않는다
    const placement=async()=>{await page.click('#profile [data-roster=import]');await page.click('[data-source=placement]');await page.waitForSelector('.roster-directory');};
    await page.evaluate(()=>localStorage.setItem('stub:hidden','S0001'));await openRoster();await placement();await page.check('#directory-all');
    check(t('배치상담 명단: 숨긴 학생은 따로 · 모두 고르기에 들어가지 않음'),/그만둔 학생 1명/.test(await page.textContent('.roster-quit'))&&/명부와 연결되지 않은 3명/.test(await page.textContent('#roster-source'))&&(await page.locator('#roster-source input[type=checkbox][value]:checked').count())===3&&!(await page.isChecked('.roster-quit input')));
    await page.fill('#directory-find','하나');check(t('배치상담 명단: 접힌 학생도 찾으면 펼쳐 보여 줌'),await page.isVisible('.roster-quit label')&&/숨긴 학생/.test(await page.textContent('.roster-quit label'))&&!(await page.isVisible('#roster-source>.roster-directory label')));await shot('명부-배치상담-그만둔학생');
    await page.click('#dialog .cross');await other([['roster-erase',{ids:['S0001']}]]);await placement();check(t('배치상담 명단: 완전히 삭제한 학생도 따로 표시'),/가상하나[^]*완전히 삭제한 학생/.test(await page.textContent('.roster-quit'))&&!/가상하나/.test(await page.textContent('#roster-source>.roster-directory')));
    await page.click('#dialog .cross');
    // 업무 홈 찾기: 배치상담 명단에서 같은 이름이 나와도 숨긴 학생 안내는 남는다
    await page.goto(base);await page.waitForSelector('#classLinks a');await page.fill('#quickStudent','가상하나');await page.waitForFunction(()=>/지원 일정/.test(document.getElementById('quickMatches').textContent));
    check(t('업무 홈 찾기: 배치상담 학생이 함께 나와도 숨긴 학생 안내가 남음'),/숨긴 학생 중에 1명/.test(await page.textContent('#quickMatches')));
    await page.fill('#quickStudent','가상넷');await page.waitForFunction(()=>/지원 일정/.test(document.getElementById('quickMatches').textContent));check(t('업무 홈 찾기: 배치상담 명단에만 있으면 없다는 문구를 지움'),!/일치하는 학생이 없습니다/.test(await page.textContent('#quickMatches')));
    await page.evaluate(()=>localStorage.removeItem('stub:hidden'));
    }

    // ── 상담: 업무 홈의 연락할 학생 → 상담 기록과 실력·학력을 한 번에 저장 → 명부의 상담 목록
    await page.evaluate(()=>localStorage.setItem('stub:leads','1'));
    await page.goto(base);await page.waitForSelector('#consultCard li');
    const later=n=>new Date(Date.now()+9*36e5+n*864e5).toISOString().slice(0,10);
    const asked=[];let leaving=true;const onDialog=d=>{asked.push(d.message());return leaving?d.accept():d.dismiss();};page.on('dialog',onDialog);  // 저장하지 않고 넘어갈지 묻는 창
    const changed=()=>page.evaluate(async()=>{await api('roster-lead',{branch:'시연',ids:['L2'],state:window.flip=window.flip==='보류'?'상담 중':'보류'});window.dispatchEvent(new Event('academy-changed'));});  // 다른 PC의 저장(상담 목록과 카드에 보이는 내용이 바뀐다)
    check(t('업무 홈: 연락할 학생(늦은 순서)'),(await page.locator('#consultCard li b').allTextContents()).join()==='가상봄,가상여름'&&/2일 지남/.test(await page.textContent('#consultCard li:first-child'))&&/오늘/.test(await page.textContent('#consultCard li:nth-child(2)')));
    check(t('업무 홈: 다음 연락일이 없는 최근 상담만 알림'),/중 1명은/.test(await page.textContent('#consultCard'))&&/가상가을/.test(await page.textContent('#consultCard'))&&!/가상겨울|가상안개/.test(await page.textContent('#consultCard')));
    check(t('업무 홈 가로 넘침 없음(상담)'),await overflow()<=0);await shot('업무홈-상담');
    await page.click('#consultCard [data-talk=L1]');await page.waitForSelector('#consult');
    check(t('상담: 진행 상태와 지난 연락일'),/등록 예정/.test(await page.textContent('.consult-now'))&&/2일 지남/.test(await page.textContent('.consult-now'))&&(await page.inputValue('#consult [name=next]'))==='');
    check(t('상담: 최초 상담은 한 번만 보임'),(await page.textContent('#consult')).split('가상 최초 상담').length===2);
    check(t('상담: 반에 등록하지 않은 학생에게 퇴원을 묻지 않음'),!(await page.locator('[data-roster=leave-one]').count()));
    await page.evaluate(()=>localStorage.setItem('stub:calls','[]'));
    await page.click('#consult .primary');await said('바뀐 내용이 없습니다');
    await page.click('[data-tab="2"]');check(t('상담: 바꾼 것이 없으면 묻지 않고 넘어감'),!asked.length&&!(await page.locator('#consult').count()));await page.click('[data-tab="0"]');
    await page.fill('#consult [name=note]','가상 통화');
    await page.click('#lookup button');await page.waitForSelector('[data-admit]');await page.click('[data-admit="0"]');await said('상담 내용에 담았습니다');
    check(t('상담: 경쟁률을 담아도 적던 내용이 남고 바로 저장하지 않음'),/^가상 통화\n./.test(await page.inputValue('#consult [name=note]'))&&!(await calls()).some(c=>c.route==='student'));
    await page.fill('#consult [name=toeic]','622');await page.click('#consult .primary');
    check(t('상담: 잘못된 점수는 저장 전에 멈춤'),await page.evaluate(()=>document.activeElement?.name==='toeic')&&!(await calls()).some(c=>c.route==='student'));
    await page.fill('#consult [name=toeic]','650');await page.click('#consult [data-next="7"]');
    await page.evaluate(()=>window.dispatchEvent(new Event('academy-changed')));await page.waitForTimeout(120);
    check(t('상담: 적는 동안 명단이 바뀌어도 입력이 남음'),(await page.inputValue('#consult [name=toeic]'))==='650'&&(await page.inputValue('#consult [name=next]'))===later(7));
    leaving=false;for(const way of ['[data-tab="2"]','#goHome','#goRoster','#new','#list [data-person=S0001]','[data-act=logout]'])await page.click(way);
    check(t('상담: 저장하지 않은 내용이 있으면 넘어가기 전에 물음(탭·메뉴·명부·새 접수·다른 학생·로그아웃)'),asked.length===6&&asked.every(v=>/저장하지 않은 내용/.test(v))&&await page.isVisible('#consult')&&(await page.inputValue('#consult [name=toeic]'))==='650',JSON.stringify(asked));
    check(t('상담: 창을 닫거나 새로 고칠 때도 물음'),await page.evaluate(()=>{const e=new Event('beforeunload',{cancelable:true});window.dispatchEvent(e);return e.defaultPrevented;}));
    asked.length=0;leaving=true;
    await page.click('#consult .primary');await said('상담 기록, 실력·학력을 저장했습니다');
    check(t('상담: 저장한 뒤에는 묻지 않음'),!(await page.evaluate(()=>{const e=new Event('beforeunload',{cancelable:true});window.dispatchEvent(e);return e.defaultPrevented;})));
    const talk=await last('student');check(t('상담: 적은 것만 한 번에 보냄'),talk.action==='consult'&&JSON.stringify(Object.keys(talk.talk))==='["note","next"]'&&talk.talk.next===later(7)&&JSON.stringify(talk.info)==='{"toeic":"650"}',JSON.stringify(talk));
    check(t('상담: 저장한 기록이 이력에 보임'),/가상 통화/.test(await page.textContent('#consult .log'))&&/7일 뒤/.test(await page.textContent('.consult-now')));
    await page.selectOption('#consult [name=math]','4');await page.click('#consult section:nth-child(2) button');await said('실력·학력을 저장했습니다');
    check(t('상담: 실력·학력만 고치면 연락 약속은 보내지 않음'),!('talk' in await last('student'))&&JSON.stringify((await last('student')).info)==='{"math":"4"}'&&/7일 뒤/.test(await page.textContent('.consult-now')));
    check(t('상담 화면 가로 넘침 없음'),await overflow()<=0);await shot('상담');

    // 지난 약속만 지우기: 칸이 비어 보여도 [없음]을 누르면 지운다
    await page.click('#goHome');await page.click('#consultCard [data-talk=L2]');await page.waitForFunction(()=>/가상여름/.test(document.querySelector('#profile h1')?.textContent||''));
    await page.click('#consult [data-next=""]');await page.click('#consult .primary');await said('상담 기록을 저장했습니다');
    check(t('상담: 지난 연락일만 지우기'),JSON.stringify((await last('student')).talk)==='{"next":""}'&&!/다음 연락/.test(await page.textContent('.consult-now')));
    // 연락일이 없는 학생: 날짜 단추를 눌렀다가 [없음]으로 되돌려도 실력·학력은 저장된다
    await page.click('#consult [data-next="3"]');await page.click('#consult [data-next=""]');await page.fill('#consult [name=gpa]','3.8');await page.click('#consult section:nth-child(2) button');await said('실력·학력을 저장했습니다');
    check(t('상담: 되돌린 연락일은 보내지 않음'),JSON.stringify(Object.keys(await last('student')))==='["student","action","info"]',JSON.stringify(await last('student')));
    // 상담을 적다가 바로 [반에 등록하기]
    await page.fill('#consult [name=note]','월요일부터 등원');await page.click('#consult [data-tab="1"]');await said('이어서 수강반을 정해 주세요');
    check(t('상담: [반에 등록하기]는 적던 내용을 먼저 저장하고 넘어감'),!asked.length&&(await last('student')).talk?.note==='월요일부터 등원'&&await page.isVisible('#enroll'));
    // 미등록으로 끝낸 학생에게 연락일을 잡으면 상담을 다시 시작한다
    await page.fill('#search','가상안개');await page.click('#list [data-person=L5]');await page.waitForFunction(()=>/가상안개/.test(document.querySelector('#profile h1')?.textContent||''));await page.click('[data-tab="0"]');await page.fill('#search','');
    await page.fill('#consult [name=note]','내년에 다시 준비');await page.click('#consult [data-next="7"]');await page.click('#consult .primary');await said('상담 기록을 저장했습니다');
    check(t('상담: 미등록 학생에게 연락일을 잡으면 상담 중으로 돌아옴'),/^상담 중다음 연락 .*7일 뒤/.test(await page.textContent('.consult-now'))&&/미등록 → 상담 중/.test(await page.textContent('#consult .log')),await page.textContent('.consult-now'));
    await page.selectOption('#consult [name=state]','미등록');await page.click('#consult [data-next="1"]');await page.click('#consult .primary');await said('미등록으로 끝내면');
    check(t('상담: 미등록과 연락일을 함께 고르면 저장하지 않고 알림'),(await page.inputValue('#consult [name=next]'))===later(1)&&/상담 중/.test(await page.textContent('.consult-now')));
    await page.click('#consult [data-next=""]');await page.click('#consult .primary');await said('상담 기록을 저장했습니다');check(t('상담: 다시 미등록으로 끝냄'),/^미등록\d/.test(await page.textContent('.consult-now')),await page.textContent('.consult-now'));
    // 예전 화면에서 등록해 남은 상담 때의 약속은 보이지 않는다
    await page.click('#list [data-person=S0003]');await page.waitForFunction(()=>/가상세찌/.test(document.querySelector('#profile h1')?.textContent||''));await page.click('[data-tab="0"]');check(t('상담: 등록한 학생에게 상담 때의 약속이 보이지 않음'),!/다음 연락|등록 예정/.test(await page.textContent('.consult-now')));
    asked.length=0;leaving=false;await page.click('[data-tab="1"]');await page.fill('#note [name=note]','가상 메모');await page.click('[data-tab="0"]');
    check(t('학생관리: 저장하지 않은 메모가 있어도 물음'),asked.length===1&&(await page.inputValue('#note [name=note]'))==='가상 메모');
    leaving=true;await page.click('[data-tab="0"]');check(t('학생관리: 넘어가겠다고 하면 넘어감'),asked.length===2&&await page.isVisible('#consult'));

    // 신규상담 접수: 같은 이름 안내, 다음 연락일, 아는 항목
    await page.click('#new');await page.fill('#intake [name=name]','가상 여름');await page.waitForSelector('#same-name button');
    check(t('접수: 이름이 같은 학생을 먼저 보여 줌'),/가상여름/.test(await page.textContent('#same-name')));
    await page.fill('#intake [name=note]','옮길 내용');await page.fill('#intake [name=target]','가상대 경영');await page.fill('#intake [name=other]','노베이스');await page.click('#same-name button');await page.waitForSelector('#consult');
    check(t('접수: 같은 학생을 열면 적던 내용이 옮겨짐'),(await page.inputValue('#consult [name=note]'))==='옮길 내용\n희망 가상대 경영'&&(await page.inputValue('#consult [name=other]'))==='노베이스'&&(await page.inputValue('#consult [name=next]'))==='');
    await page.click('#new');await page.fill('#intake [name=name]','가상봄');await page.fill('#intake [name=toeic]','700');await page.fill('#intake [name=other]','노베이스');await page.click('#same-name button');await page.waitForFunction(()=>document.querySelector('#consult [name=other]')?.value==='노베이스');
    check(t('접수: 이미 적혀 있는 점수는 덮어쓰지 않고 알림'),(await page.inputValue('#consult [name=toeic]'))==='650'&&/그대로 두었습니다: 토익$/.test(await page.textContent('#feedback')),await page.textContent('#feedback'));
    await page.click('#new');await page.fill('#intake [name=name]','가상봄');await page.fill('#intake [name=tail]','0333');await page.selectOption('#intake [name=track]','학사');await page.click('#same-name button');await said('옮기지 않은 칸');
    check(t('접수: 상담 화면에 없는 칸은 옮기지 않았다고 알림'),/학생관리에서 고칠 수 있습니다: 전화 뒷자리, 지원 전형$/.test(await page.textContent('#feedback')),await page.textContent('#feedback'));
    // 접어 둔 칸에 잘못된 값이 있으면 펼쳐서 보여 준다
    await page.click('#new');await page.fill('#intake [name=name]','가상접힘');await page.fill('#intake [name=toeic]','622');await page.click('#intake .start-info summary');const before=(await calls()).length;await page.click('#intake .primary');await page.waitForTimeout(150);
    check(t('접수: 접힌 칸의 잘못된 값을 펼쳐서 알림'),await page.evaluate(()=>document.querySelector('.start-info').open&&document.activeElement?.name==='toeic')&&(await calls()).length===before);
    await page.click('#new');await page.fill('#intake [name=name]','가상새싹');check(t('접수: 다른 이름이면 안내가 사라짐'),!(await page.locator('#same-name button').count()));
    await page.fill('#intake [name=tail]','0404');await page.click('#intake [data-next="1"]');await page.fill('#intake [name=school]','가상대학교');await page.selectOption('#intake [name=path]','학점은행제');await page.selectOption('#intake [name=english]','2');
    check(t('접수 화면 가로 넘침 없음'),await overflow()<=0);await shot('상담접수');
    await page.click('#intake .primary');await said('신규상담을 등록했습니다');
    const came=await last('intake');check(t('접수: 항목과 다음 연락일을 함께 보냄'),came.next===later(1)&&came.school==='가상대학교'&&came.path==='학점은행제'&&came.english==='2'&&came.toeic==='');
    await page.click('[data-tab="0"]');check(t('접수한 항목이 상담 화면에 채워짐'),(await page.inputValue('#consult [name=path]'))==='학점은행제'&&/1일 뒤/.test(await page.textContent('.consult-now')));

    // 명부의 상담 목록
    await page.click('#goHome');await page.waitForSelector('#consultCard:not([hidden])');await page.click('[data-talks=list]');await page.waitForSelector('.roster[data-group="상담"] table');
    check(t('상담 목록: 진행 중인 학생을 연락일 순서로'),(await page.locator('.roster-name b').allTextContents()).join()==='가상새싹,가상봄,가상가을,가상여름,가상겨울'&&/상담 5/.test(await page.textContent('.roster-bar')),(await page.locator('.roster-name b').allTextContents()).join());
    check(t('왼쪽 목록: 미등록으로 끝난 상담은 이름으로 찾을 때만'),!/가상안개/.test(await page.textContent('#list')));
    check(t('상담 목록 가로 넘침 없음'),await page.evaluate(()=>{const d=document.querySelector('.roster .scroll');return d.scrollWidth-d.clientWidth;})<=0&&await overflow()<=0);await shot('상담목록');
    await page.selectOption('#roster-phase','미등록');check(t('상담 목록: 미등록 보기'),(await page.locator('.roster-name b').allTextContents()).join()==='가상안개');
    await page.selectOption('#roster-phase','');await page.check('[data-pick=L4]');await page.click('[data-roster=lead]');await said('바꿀 진행 상태를 고르세요');
    check(t('상담 학생만 고르면 진행 상태와 등록만 보임'),await page.isVisible('#roster-state')&&!(await page.locator('.roster-pick [data-roster=leave]').count())&&/등록할 반/.test(await page.textContent('.roster-pick')));
    await page.focus('#roster-state');await page.selectOption('#roster-state','미등록');await page.fill('#roster-to','오후');await changed();await page.waitForTimeout(120);
    await page.locator('[data-pick=L3]').click({delay:100});check(t('상담 목록: 반을 적는 동안 명단이 바뀌어도 누른 학생이 골라짐'),await page.isChecked('[data-pick=L3]')&&/2명 선택/.test(await page.textContent('.roster-pick')));
    await changed();await page.waitForTimeout(120);await page.uncheck('[data-pick=L3]');
    check(t('상담 목록: 고른 진행 상태와 적던 반은 다시 그려도 남음'),(await page.inputValue('#roster-state'))==='미등록'&&(await page.inputValue('#roster-to'))==='오후');
    await page.click('[data-roster=lead]');await said('진행 상태를 바꿨습니다: 미등록');
    check(t('상담 목록: 여러 명 진행 상태 바꾸기'),JSON.stringify(await last('roster-lead'))===JSON.stringify({branch:'시연',ids:['L4'],state:'미등록'})&&/상담 4/.test(await page.textContent('.roster-bar')));
    await page.check('[data-pick=L3]');await page.fill('#roster-to','오전반');await page.click('.roster-pick [data-roster=move]');await said('오전반으로 옮겼습니다');
    check(t('상담 목록에서 바로 반에 등록'),/상담 3/.test(await page.textContent('.roster-bar'))&&(await last('roster-move')).ids.join()==='L3');

    // 연락할 학생이 많으면 펼쳐서 모두 볼 수 있다(재원생은 상담 목록에 없다)
    await page.evaluate(async d=>{for(const n of '일이삼사오육')await api('intake',{request:n,name:'가상연락'+n,branch:'시연',track:'일반',target:'',tail:'',note:'',next:d});await api('student',{student:'S0001',action:'consult',talk:{next:d}});},later(0));
    await page.click('#goHome');await changed();const rest=page.locator('#consultCard details [data-talk]');
    check(t('업무 홈: 여섯 명이 넘으면 접어 두고 인원을 알림'),(await page.locator('#consultCard > ul li').count())===6&&/^외 \d+명$/.test(await page.textContent('#consultCard summary'))&&!(await rest.first().isVisible()));
    await page.click('#consultCard summary');await page.evaluate(()=>api('intake',{request:'q',name:'가상연락칠',branch:'시연',track:'일반',target:'',tail:'',note:'',next:day()}));await changed();await page.waitForTimeout(120);
    check(t('업무 홈: 펼친 목록에서 재원생까지 모두 보임(다시 그려도 펼친 채)'),/가상하나/.test(await page.textContent('#consultCard'))&&await rest.first().isVisible()&&(await page.locator('#consultCard [data-talk]').count())>=8);
    await page.click('#goStudents');await page.waitForSelector('.roster');

    // 재원생 현황 엑셀: 시트 고르기, 전적대·수강 시작월 함께 읽기
    await page.click('#profile [data-roster=import]');
    await page.setInputFiles('#import-file',{name:'현황.xlsx',mimeType:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',buffer:xlsx({'업무':[['할 일'],['가상']],'숨김 재원생':[['이름'],['가상숨김']],
      '25 재원생현황':[['성명','연락처','반'],['가상작년','000-0000-0051','오전반']],'26  재원생현황 ':[['26 재원생현황'],[],['번호','성명','연락처','반','전적대학교','학과','수강기간'],[1,'가상하나','000-0000-0001','오전반','가상대학교','경영학과','26.3~27.1'],[2,'가상현황','000-0000-0052','오전반','가상을대학교','영문학과','2026-05'],[3,'가상월일','000-0000-0053','오전반','','','3.2~12.1']]})});
    await page.waitForSelector('#import-sheet');
    check(t('불러오기: 시트가 여러 장이면 재원생 현황을 먼저 고름 · 숨긴 시트 제외 · 이름의 공백도 그대로'),(await page.inputValue('#import-sheet'))==='26  재원생현황 '&&(await page.locator('#import-sheet option').allTextContents()).join()==='업무,25 재원생현황,26  재원생현황 ');
    await page.click('[data-roster=check]');await page.waitForSelector('.roster-preview');
    const reads=await page.textContent('.roster-preview');
    check(t('불러오기: 학생마다 읽은 값을 보여 줌'),/전적대 가상대학교 · 전적대 학과 경영학과 · 수강 시작월 2026-03/.test(reads)&&/전적대 가상을대학교/.test(reads),reads);
    check(t('불러오기: 연도 없는 수강기간은 읽지 못한 칸으로 알림'),/가상월일[^]*읽지 못한 칸: 수강 시작월/.test(reads),reads);
    check(t('불러오기 창 가로 넘침 없음(상담 정보)'),await page.evaluate(()=>{const d=document.getElementById('dialog');return d.scrollWidth-d.clientWidth;})<=0);await shot('명단-상담정보');
    await page.click('[data-roster=save]');await said('저장했습니다');
    check(t('불러오기: 상담 정보를 함께 저장'),JSON.stringify((await last('roster-save')).rows.map(r=>r.info||0))===JSON.stringify([{school:'가상대학교',major:'경영학과',started:'2026-03'},{school:'가상을대학교',major:'영문학과',started:'2026-05'},0]));
    await page.click('#profile [data-roster=import]');
    await page.setInputFiles('#import-file',{name:'한장.xlsx',mimeType:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',buffer:xlsx({'숨김 작년':[['이름','휴대폰','반'],['가상작년','000-0000-0051','오전반']],'명단':[['이름','휴대폰','반'],['가상하나','000-0000-0001','오전반']]})});
    await page.click('[data-roster=check]');await page.waitForSelector('.roster-preview');check(t('불러오기: 보이는 시트가 한 장이면 묻지 않고 그 시트를 읽음'),/그대로 1/.test(await page.textContent('.roster-sum'))&&!/가상작년/.test(await page.textContent('.roster-preview')),await page.textContent('.roster-preview'));
    await page.click('[data-roster=back]');await page.fill('#import-text','26 재원생현황\n가상앞\t0061\t오전반\n이름\t뒷자리\t반\n가상뒤\t0062\t오전반');await page.click('[data-roster=check]');await page.waitForSelector('.roster-preview');
    check(t('불러오기: 머리글 위에 적힌 학생도 읽음'),/새 학생 2/.test(await page.textContent('.roster-sum'))&&/가상앞[^]*가상뒤/.test(await page.textContent('.roster-preview'))&&/1개: 26 재원생현황$/.test(await page.textContent('#import-others')),await page.textContent('#dialogbody'));
    await page.click('#dialog .cross');

    // 업무 홈이 부르던 경쟁률 조회가 늦게 실패해도, 그사이 다른 화면에서 저장한 알림을 덮지 않는다
    await page.evaluate(()=>localStorage.setItem('stub:rates-fail','900'));await page.goto(base);await page.waitForSelector('#consultCard li');
    await page.click('#consultCard [data-talk=L1]');await page.waitForSelector('#consult');await page.fill('#consult [name=note]','가상 확인');await page.click('#consult .primary');await said('상담 기록을 저장했습니다');await page.waitForTimeout(1100);
    check(t('업무 홈의 늦은 조회 실패가 저장 알림을 덮지 않음'),/상담 기록을 저장했습니다/.test(await page.textContent('#feedback')),await page.textContent('#feedback'));
    await page.click('#goHome');await said('경쟁률 자료를 불러오지 못했습니다');check(t('업무 홈에서는 조회 실패를 알림'),true);
    await page.evaluate(()=>{localStorage.removeItem('stub:rates-fail');localStorage.removeItem('stub:leads');});page.off('dialog',onDialog);

    // ── 학생 상세: 이름 고치기·성적 고치기
    await page.goto(base+'?student=S0001');await page.waitForSelector('[data-regrade]');
    check(t('성적: 직접 입력만 고치기 단추'),(await page.locator('[data-regrade]').count())===1);
    await page.click('[data-regrade]');await page.fill('#regrade [name=score]','85');await page.click('[data-roster=regrade-go]');await said('성적을 고쳤습니다');
    check(t('성적 고치기'),(await last('regrade')).was==='70/100'&&/85/.test(await page.textContent('#panel table')));
    page.once('dialog',d=>d.accept());
    await page.waitForFunction(()=>!document.getElementById('dialog').open);await page.click('[data-regrade]');await page.click('[data-roster=regrade-del]');await said('성적을 지웠습니다');
    await page.waitForFunction(()=>!document.querySelector('[data-regrade]'));check(t('성적 지우기'),!(await page.locator('[data-regrade]').count()));
    await page.click('[data-tab="1"]');await page.click('summary:has-text("이름·전형 고치기")');await page.fill('#basic [name=name]','가상한나');await page.selectOption('#basic [name=track]','학사');await page.click('#basic button');
    await said('오늘 이미 연 수업에도');check(t('이름·전형 고치기'),(await page.textContent('#profile h1'))==='가상한나');
    await page.fill('#att [name=date]',new Date(Date.now()+9*36e5-5*864e5).toISOString().slice(0,10));await page.selectOption('#att [name=state]','결석');await page.selectOption('#att [name=reason]','병결');await page.click('#att button');await said('학생 기록을 저장했습니다');
    check(t('학생 상세 출결 사유'),(await last('student')).reason==='병결'&&/결석 · 병결/.test(await page.textContent('#panel table')));
    // 잘못 남은 출결을 학생 상세에서 지운다(반을 옮겨 앞 반 출석부에 보이지 않는 학생)
    const fifth=new Date(Date.now()+9*36e5-5*864e5).toISOString().slice(0,10);
    await page.fill('#att [name=date]',fifth);await page.selectOption('#att [name=state]','');await page.click('#att button');await page.waitForFunction(()=>!/결석 · 병결/.test(document.querySelector('#panel table')?.textContent||''));
    check(t('학생 상세: 출결 기록 지우기'),(await last('student')).state===''&&(await last('student')).date===fifth);

    // ── 반 출석부: 출결 칸·결석 일괄·마감 안내·월간 출석표
    const kday=n=>new Date(Date.now()+9*36e5-n*864e5).toISOString().slice(0,10);
    await page.evaluate(()=>localStorage.setItem('stub:opened','1'));
    await page.goto(base+'class.html');await page.waitForSelector('#rows select');
    check(t('출결 칸: 입실 시각과 출석'),(await page.inputValue('[data-attend=S0001]'))==='출석'&&/08:5\d/.test(await page.textContent('#rows tr:first-child')));
    await page.selectOption('[data-attend=S0002]','결석:병결');await page.waitForFunction(()=>document.querySelector('[data-attend=S0002]')?.value==='결석:병결');
    const mark=await last('student');check(t('출결 칸: 고르면 바로 저장'),mark.state==='결석'&&mark.reason==='병결'&&mark.lesson==='오전반');
    // 다른 학생이 입실해 명단이 바뀌어도 고르고 있는 출결 칸은 그대로 두고, 칸을 벗어나면 새로 그린다.
    await page.focus('[data-attend=S0003]');
    await page.evaluate(()=>{window.__cell=document.querySelector('[data-attend=S0003]');window.dispatchEvent(new Event('academy-changed'));});await page.waitForTimeout(120);
    check(t('출결 칸: 고르는 동안 표를 다시 그리지 않음'),await page.evaluate(()=>window.__cell.isConnected&&document.activeElement===window.__cell));
    await page.evaluate(()=>document.activeElement.blur());await page.waitForFunction(()=>!window.__cell.isConnected);
    check(t('출결 칸: 벗어나면 새로 그림'),(await page.locator('#rows select').count())===3);
    // 서버 응답을 기다리는 사이에 누른 버튼: 누르고 있는 동안에는 표를 바꾸지 않고, 뗀 뒤에 그린다
    await page.evaluate(()=>{localStorage.setItem('stub:boardMs','250');const b=window.__pressed=document.querySelector('#rows button');window.__hits=0;b.addEventListener('click',e=>{window.__hits++;e.stopPropagation();e.preventDefault();});b.scrollIntoView({block:'center'});window.dispatchEvent(new Event('academy-changed'));});
    const spot=await page.locator('#rows button').first().boundingBox();await page.mouse.move(spot.x+spot.width/2,spot.y+spot.height/2);await page.mouse.down();await page.waitForTimeout(450);await page.mouse.up();
    await page.waitForFunction(()=>!window.__pressed.isConnected);check(t('표를 새로 그리는 사이에 누른 버튼도 눌림'),(await page.evaluate(()=>window.__hits))===1);
    await page.evaluate(()=>localStorage.removeItem('stub:boardMs'));
    await page.click('[data-filter="미입실"]');check(t('미입실 학생만 보기'),(await page.locator('#rows tr:visible').count())===1);
    await page.click('#close');await page.waitForFunction(()=>/마감했습니다/.test(document.getElementById('notice').textContent));
    check(t('마감: 결석 자동 기록 안내'),/가상세찌 학생을 결석으로 기록/.test(await page.textContent('#notice')));
    await page.evaluate(()=>localStorage.setItem('stub:waiting','1'));await page.click('#close');await page.waitForFunction(()=>/기록하지 않았습니다/.test(document.getElementById('notice').textContent));
    check(t('마감: 판단이 안 되면 직원에게 맡김'),/\[모두 결석으로 기록\]/.test(await page.textContent('#notice')));
    // 마감 처리가 끝나기 전에 누른 단추도 이어서 처리한다(두 번 누른 것은 한 번만)
    await page.evaluate(()=>{localStorage.setItem('stub:closeMs','400');localStorage.setItem('stub:calls','[]');document.getElementById('close').click();document.getElementById('close').click();document.getElementById('open').click();});
    await page.waitForFunction(()=>/이어서 처리합니다/.test(document.getElementById('notice').textContent));
    await page.waitForFunction(()=>JSON.parse(localStorage.getItem('stub:calls')).some(c=>c.route==='class/open'));
    check(t('마감이 끝나기 전에 누른 열기도 처리 · 두 번 누른 마감은 한 번'),(await calls()).filter(c=>/class\/(open|close)/.test(c.route)).map(c=>c.route).join()==='class/close,class/open');
    await page.evaluate(()=>localStorage.removeItem('stub:closeMs'));await page.waitForFunction(()=>/출석을 열었습니다/.test(document.getElementById('notice').textContent));
    // 수업이 있던 날의 빈 출결
    await page.evaluate(()=>{const p=Academy;return p.api('student',{student:'S0003',action:'attendance',date:new Date(Date.now()+9*36e5-2*864e5).toISOString().slice(0,10),lesson:'오전반',state:''});});
    await page.fill('#date',kday(2));await page.dispatchEvent('#date','change');await page.waitForSelector('#absent-rest:not([hidden])');
    check(t('출결 없는 학생 안내'),/출결이 없는 학생 1명/.test(await page.textContent('#absent-rest')));
    // 같은 날 다른 반에 출석한 학생(낮에 반을 옮김)은 표시만 하고 결석을 묻지 않는다
    const again=async v=>{await page.evaluate(v=>{v?localStorage.setItem('stub:elsewhere',v):localStorage.removeItem('stub:elsewhere');document.getElementById('date').dispatchEvent(new Event('change'));},v);};
    await again('S0003');await page.waitForSelector('#rows .moved');
    check(t('낮에 반을 옮긴 학생: 다른 반 출석 표시 · 결석을 묻지 않음'),/같은 날 새벽반 출석/.test(await page.textContent('#rows'))&&!(await page.isVisible('#absent-rest')));
    await again('');await page.waitForSelector('#absent-rest:not([hidden])');
    page.once('dialog',d=>d.accept());await page.click('#absent-rest button');await page.waitForFunction(()=>/결석으로 기록했습니다/.test(document.getElementById('notice').textContent));
    await page.waitForSelector('#absent-rest',{state:'hidden'});check(t('출결 없는 학생 결석 일괄 기록'),(await last('class/absent')).date===kday(2));
    await page.fill('#date',kday(9));await page.dispatchEvent('#date','change');await page.waitForTimeout(150);
    check(t('수업이 없던 날은 결석을 묻지 않음'),!(await page.isVisible('#absent-rest')));
    await page.waitForSelector('.month');
    const month=await page.evaluate(()=>[...document.querySelectorAll('.month tbody tr')].map(r=>r.textContent));
    check(t('월간 출석표: 학생별 출석률'),month.length===3&&month.every(r=>/%/.test(r)),month.join(' / '));
    await page.selectOption('#month-sort','rate');check(t('월간 출석표: 출석률 낮은 순'),/가상세찌/.test(await page.textContent('.month tbody tr:first-child')));
    await page.evaluate(()=>{window.print=()=>{window.__paper=document.querySelectorAll('#month-paper tbody tr').length;};});await page.click('#month-print');
    check(t('월간 출석표 인쇄'),(await page.evaluate(()=>window.__paper))===3);
    await page.evaluate(()=>window.dispatchEvent(new Event('afterprint')));
    const [file]=await Promise.all([page.waitForEvent('download'),page.click('#month-save')]);
    const saved=await readFile(await file.path(),'utf8');
    check(t('월간 출석표 엑셀 저장'),/출석표\.csv$/.test(file.suggestedFilename())&&saved.startsWith('\ufeff"이름"')&&saved.includes('"병결"'),file.suggestedFilename());
    check(t('반 출석부 가로 넘침 없음(출석표)'),await overflow()<=0);
    await page.evaluate(()=>scrollTo(0,0));await shot('반출석부-월간');
    await page.evaluate(()=>{for(const k of ['stub:opened','stub:waiting'])localStorage.removeItem(k);});

    // ── 업무 홈: 지난 결석 정리 안내(하루 한 번)와 이번 주 입시 일정
    await page.evaluate(d=>{localStorage.setItem('stub:sweep',JSON.stringify([{date:d,classroom:'오전반',names:['가상세찌','가상두리']}]));localStorage.removeItem('attendance-sweep:시연');},kday(1));
    await page.goto(base);await said('입실하지 않은 2명을 결석으로 기록했습니다');
    const swept=(await calls()).filter(c=>c.route==='class/sweep').length;
    await page.goto(base);await page.waitForSelector('#seasonCard li');
    check(t('업무 홈: 지난 결석 정리는 하루 한 번'),(await calls()).filter(c=>c.route==='class/sweep').length===swept);
    check(t('업무 홈: 이번 주 입시 일정'),/원서 마감[\s\S]*가상갑대[\s\S]*가상하나/.test(await page.textContent('#seasonCard')));
    check(t('업무 홈: 지원 확정은 그날 다시 조회하지 않음'),!(await page.evaluate(()=>window.__choices||0)));
    check(t('저장해 둔 지원 확정에 이름 없음'),await page.evaluate(()=>{const v=localStorage.getItem('season:시연');return !!v&&!/가상하나|가상넷/.test(v);}));
    check(t('업무 홈 가로 넘침 없음(입시 일정)'),await overflow()<=0);
    await shot('업무홈-입시');
    // 명부가 바뀌면(다른 PC의 저장도) 보고 있는 일정에 바로 반영한다
    const elsewhere=(...steps)=>page.evaluate(async steps=>{const role=sessionStorage.getItem('stub:role')||'staff';
      for(const [route,body] of steps){if(route==='roster-erase')sessionStorage.setItem('stub:role','hq');await api(route,{branch:'시연',...body});sessionStorage.setItem('stub:role',role);}window.dispatchEvent(new Event('academy-changed'));},steps);
    const one='1'.repeat(64),shows=(sel,re,yes=true)=>page.waitForFunction(([sel,re,yes])=>new RegExp(re).test(document.querySelector(sel)?.textContent||'')===yes,[sel,re,yes],{timeout:4000}).then(()=>true,()=>false);
    const joinOne=['student',{student:'S0001',action:'link',placement:one}],hideOne=['roster-hide',{ids:['S0001'],reason:'',quitting:['S0001']}],backOne=['roster-move',{ids:['S0001'],classroom:'오전반'}];
    await elsewhere(joinOne,hideOne);check(t('업무 홈: 숨긴 학생은 이번 주 입시 일정에서 바로 빠짐'),await shows('#seasonCard','가상하나',false)&&await page.isVisible('#seasonCard'));
    await elsewhere(backOne);check(t('업무 홈: 다시 등록하면 일정에 다시 나옴'),await shows('#seasonCard','가상하나'));
    await page.click('[data-season=all]');await page.waitForSelector('#season-days section');
    const season=await page.textContent('#season-days');
    check(t('우리 분원 학생: 날짜별 일정과 겹치는 시험'),/오늘/.test(season)&&(season.match(/시간 겹침/g)||[]).length===2&&!/추가 합격/.test(season),season.slice(0,200));
    check(t('우리 분원 학생: 지원 확정 인원'),/2 \/ 4명/.test(await page.textContent('#season')));
    await page.selectOption('#season-span','30');check(t('우리 분원 학생: 기간 넓히기'),/추가 합격/.test(await page.textContent('#season-days')));
    await page.click('[data-season-kind=발표]');check(t('우리 분원 학생: 종류로 거르기'),(await page.locator('#season-days tr').count())===2);
    // 명부에서 숨긴 학생은 빼고, 몇 명을 뺐는지 알린다. 적고 있던 검색 칸은 그대로 둔다
    await page.click('[data-season-kind=""]');await page.click('#season-find');await page.keyboard.type('가상');await elsewhere(hideOne);
    check(t('우리 분원 학생: 숨긴 학생은 바로 제외'),await shows('#season-count','1 / 3명[^]*숨기거나 삭제한 학생 1명 제외')&&!/가상하나/.test(await page.textContent('#season-days')),(await page.textContent('#season')).slice(0,160));
    check(t('우리 분원 학생: 명단이 바뀌어도 검색 칸의 글과 커서가 그대로'),await page.evaluate(()=>document.activeElement?.id==='season-find'&&document.activeElement.value==='가상'));
    await elsewhere(['roster-erase',{ids:['S0001']}]);await page.waitForTimeout(150);
    check(t('우리 분원 학생: 완전히 삭제한 학생이 일정에 다시 나오지 않음'),await shows('#season-count','1 / 3명[^]*숨기거나 삭제한 학생 1명 제외')&&!/가상하나/.test(await page.textContent('#season')));
    await page.click('#goHome');await page.waitForSelector('#seasonCard:not([hidden])');check(t('업무 홈: 완전히 삭제한 학생도 나오지 않음'),await shows('#seasonCard','가상하나',false));
    // 한 사람의 기록이 둘이어서 숨긴 쪽에 연결돼 있으면, 일정에는 남고 누르면 다니는 쪽이 열린다
    await page.goto(base);await page.waitForSelector('#seasonCard li');await elsewhere(['student',{student:'S0002',action:'link',placement:one}],['roster-hide',{ids:['S0002'],reason:'',quitting:['S0002']}]);
    await page.click('[data-season=all]');await page.waitForSelector('#season-days section');await page.click('[data-season-person="'+one+'"]');await page.waitForSelector('[data-tab="5"]');
    check(t('우리 분원 학생: 숨긴 기록에 연결돼 있어도 다니는 학생의 기록을 엶'),/가상하나/.test(await page.textContent('#profile'))&&!(await page.locator('.hidden-student').count()));
    await page.waitForSelector('[data-season-link]');check(t('원서: 숨긴 기록에 연결된 배치상담 학생을 옮겨 올 수 있음'),/가상하나 · 끝 0001 \(뒷자리 같음\) · 숨긴 기록에서 옮겨 오기/.test(await page.textContent('.season-link')));
    await page.click('[data-season-link]');await page.waitForSelector('#confirmed table');check(t('원서: 옮기면 숨긴 기록의 연결은 풀림'),await page.evaluate(one=>people.filter(p=>p.placement===one).map(p=>p.id).join()==='S0001',one));
    await page.goto(base);await page.waitForSelector('#seasonCard li');await page.click('[data-season=all]');await page.waitForSelector('#season-days section');await page.selectOption('#season-span','30');await page.click('[data-season-kind=발표]');
    await page.click('[data-season=copy]');await said('일정을 복사했습니다');
    check(t('우리 분원 학생: 글로 복사'),/가상병대 최초 합격 발표 — 가상넷/.test(await page.evaluate(()=>navigator.clipboard.readText())));
    check(t('우리 분원 학생 가로 넘침 없음'),await overflow()<=0);
    await shot('우리분원학생');
    await page.click('[data-season-kind=""]');await page.click('#season-days [data-season-person]');await page.waitForSelector('#studentAgenda .student-title');
    check(t('명부와 연결되지 않은 학생은 개인 일정으로'),/가상하나/.test(await page.textContent('#studentAgenda'))&&await page.isVisible('#diaryAll'));

    // ── 원서·결과: 배치상담 연결과 자동 채움
    await page.goto(base+'?student=S0001');await page.waitForSelector('[data-tab="5"]');await page.click('[data-tab="5"]');await page.waitForSelector('[data-season-link]');
    check(t('원서: 이름이 같은 배치상담 학생을 끝자리와 함께 제안'),/가상하나 · 끝 0001 \(뒷자리 같음\)/.test(await page.textContent('.season-link')));
    await page.click('[data-season-link]');await page.waitForSelector('#confirmed table');
    check(t('원서: 지원 확정과 남은 일정 자동 표시'),/지원 확정 2건/.test(await page.textContent('#confirmed'))&&/필기 10:00–11:30/.test(await page.textContent('#confirmed')));
    await page.click('[data-unit-record="0"]');
    check(t('원서: 마감일과 시험일 자동 입력'),(await page.inputValue('#application [name=deadline]'))===kday(0)&&(await page.inputValue('#application [name=exam]'))===kday(-2));
    await page.selectOption('#application [name=state]','지원 확정');await page.click('#application button.primary');await said('지원 기록을 저장했습니다');
    await page.waitForFunction(()=>/수정/.test(document.querySelector('#confirmed table')?.textContent||''));check(t('원서: 기록한 상태가 지원 확정 표에 이어짐'),(await last('application')).from==='placement');
    await shot('원서-자동채움');

    // ── 합격자 취합: 붙여넣은 결과를 학생·원서와 대조해 저장하고 단계별로 센다
    await page.click('#goOutcomes');await page.waitForSelector('#outcomes');
    check(t('합격자 취합: 기록한 원서가 보임'),/가상갑대/.test(await page.textContent('#outRows')));
    await page.click('#outOpen');await page.fill('#outSchool','가상을대학교');await page.fill('#outPaste','가상하나\t가상영문\t합격\n가상두리\t가상영문\t불합격\n가상없음\t가상영문\t합격');
    await page.evaluate(()=>api('roster-hide',{branch:'시연',ids:['S0002'],reason:'',quitting:['S0002']}));
    await page.click('#outPreview');await page.waitForSelector('#outSave');
    check(t('합격자 취합: 고를 학생이 숨긴 학생이면 알려 줌'),/숨긴 학생/.test(await page.locator('#outReview select').nth(1).textContent())&&!/숨긴 학생/.test(await page.locator('#outReview select').nth(0).textContent()));
    check(t('합격자 취합: 새 원서는 직원이 고를 때까지 보류'),await page.isDisabled('#outSave')&&/학생 미등록/.test(await page.textContent('#outReview')));
    for(const i of [0,1])await page.locator('#outReview select').nth(i).selectOption('0');
    await page.click('#outSave');await page.waitForFunction(()=>/1차 결과 2건 저장/.test(document.getElementById('outMessage').textContent));
    check(t('합격자 취합: 저장하지 않은 행만 남음'),(await page.inputValue('#outPaste')).trim()==='가상없음\t가상영문\t합격');
    const totals=await page.textContent('#outStats');check(t('합격자 취합: 1차 합격·불합격을 따로 셈'),/1차 합격1명 · 1건/.test(totals)&&/1차 불합격1명 · 1건/.test(totals)&&/최종 합격0명 · 0건/.test(totals),totals);
    check(t('합격자 취합 창 가로 넘침 없음'),await page.evaluate(()=>{const d=document.getElementById('dialog');return d.scrollWidth-d.clientWidth;})<=0&&await overflow()<=0);
    await shot('합격자취합');
    // 합격자 자료 양식: 최종 합격이 없으면 알리고, 있으면 기존 합격자 자료와 같은 칸으로 저장한다
    await page.click('#outRecords');check(t('합격자 자료: 최종 합격이 없으면 알림'),/기록된 원서가 없습니다/.test(await page.textContent('#outMessage')));
    await page.evaluate(()=>{const a=people.find(p=>p.id==='S0001');a.base={school:'가상대',toeic:620,english:3,started:'2026-03'};a.applications[0].state='합격';});
    const [records]=await Promise.all([page.waitForEvent('download'),page.click('#outRecords')]),lines=(await readFile(await records.path(),'utf8')).split('\r\n');
    check(t('합격자 자료: 기존 자료와 같은 칸'),lines[0]==='\ufeff"분원","합격연도","이름","폰_네자리","토익","수능","기타","수강개월","시작월","전적대","학과","합격순번","합격대학","합격학과","합격대학_원문","출처"'&&lines.length===2&&/^"시연","2027","가상하나","\d{4}","620","영어 3","미확인","\d+","3","가상대학교","미확인","1","가상을대학교","가상영문","가상을대학교","학사운영실/.test(lines[1]),lines.join(' | '));
    check(t('합격자 자료: 외부로 보내지 말라고 알림'),/외부로 보내지 마세요/.test(await page.textContent('#outMessage')));
    await page.click('#dialog .cross');
    // 취합에 '가상을대학교'로 넣은 원서와 배치상담의 '가상을대'를 같은 원서로 본다
    await page.waitForFunction(()=>/1차 합격/.test(document.querySelector('#confirmed table')?.textContent||''));
    check(t('원서: 취합으로 넣은 결과가 지원 확정 표에 이어짐'),/수정/.test(await page.locator('#confirmed tbody tr').nth(1).textContent()));
    await page.click('[data-unit-record="1"]');check(t('원서: 같은 원서를 두 건으로 만들지 않고 고침'),/가상을대학교/.test(await page.textContent('#dialogbody h3'))&&(await page.inputValue('#application [name=firstResult]'))==='합격');
    await page.click('#dialog .cross');
    }

    // 로그인 없이 보는 학생 체험 화면으로 가는 길
    await page.goto(base);await page.waitForSelector('#shortcuts a[href="./preview.html"]',{state:'attached'});
    check(t('업무 홈 메뉴에 학생 화면 체험'),await page.getAttribute('#shortcuts a[href="./preview.html"]','target')==='_blank');await shot('업무홈-체험링크');
    await page.evaluate(()=>{document.getElementById('home').hidden=true;bootForm();});
    check(t('로그인 화면에 학생 화면 체험'),await page.isVisible('#signin a.try[href="./preview.html"]')&&await overflow()<=0);await shot('로그인-체험링크');

    check(t('스크립트 오류 없음'),!errors.length,errors.join(' | '));
    await context.close();
  }catch(e){  // 중간에 멈춰도 그때까지의 결과와 화면 알림을 함께 보여 준다
    const page=browser.contexts()[0]?.pages()[0],said=await page?.evaluate(()=>[document.getElementById('feedback'),document.getElementById('notice'),document.getElementById('import-note')].map(x=>x?.textContent).filter(Boolean).join(' / ')).catch(()=>'');
    check(tag+' · 검사가 중간에 멈춤',false,String(e.stack||e).split('\n').filter(l=>/Error|exceeded|verify-academy|waiting for/.test(l)).slice(0,4).join(' ').trim()+(said?' | 화면 알림: '+said:''));
  }finally{await browser.close();}
}
try{await Promise.all([run(1280,900,'PC'),run(390,844,'휴대폰'),verifyPreview({chromium,base,root,check,shots})]);}
finally{
  server.close();
  await rm(root,{recursive:true,force:true});
}
for(const r of results)console.log((r.ok?'PASS ':'FAIL ')+r.name+(r.ok||!r.detail?'':' — '+r.detail));
const failed=results.filter(r=>!r.ok).length;
console.log(`\n${results.length-failed}/${results.length} 통과`);
process.exit(failed?1:0);
