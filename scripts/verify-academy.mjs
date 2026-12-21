// 학사운영실 화면 회귀 검사. 합성 데이터만 사용한다.
//   node scripts/verify-academy.mjs [--shots 폴더]
// academy/를 임시 폴더에 복사하고 academy.js를 scripts/academy-stub.js로 바꾼 뒤
// 업무 홈·학생 상세·반 출석부·학생 응시 화면을 PC(1280)·휴대폰(390) 폭에서 검사한다.
import {createServer} from 'node:http';
import {cp,mkdtemp,readFile,rm,mkdir} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {tmpdir} from 'node:os';
import {join,extname,resolve,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {deflateRawSync} from 'node:zlib';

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
function xlsx(rows){
  const esc=v=>String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;');
  const strings=[],sid=v=>{let i=strings.indexOf(v);if(i<0){strings.push(v);i=strings.length-1;}return i;};
  const colName=i=>String.fromCharCode(65+i);
  const sheet='<?xml version="1.0" encoding="UTF-8"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>'+
    rows.map((r,ri)=>'<row r="'+(ri+1)+'">'+r.map((v,ci)=>v===''?'':typeof v==='number'?'<c r="'+colName(ci)+(ri+1)+'"><v>'+v+'</v></c>':'<c r="'+colName(ci)+(ri+1)+'" t="s"><v>'+sid(v)+'</v></c>').join('')+'</row>').join('')+'</sheetData></worksheet>';
  const files={'[Content_Types].xml':'<Types/>',
    'xl/workbook.xml':'<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="명단" sheetId="1" r:id="rId1"/></sheets></workbook>',
    'xl/_rels/workbook.xml.rels':'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Target="worksheets/sheet1.xml"/></Relationships>',
    'xl/worksheets/sheet1.xml':sheet,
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
const browser=await chromium.launch();
try{
  for(const [width,height,tag] of [[1280,900,'PC'],[390,844,'휴대폰']]){
    const context=await browser.newContext({viewport:{width,height}});
    await context.grantPermissions(['clipboard-read','clipboard-write'],{origin:new URL(base).origin});
    const page=await context.newPage();
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{if(m.type()==='error'&&!m.text().includes('stub: daily-settings'))errors.push(m.text());});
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
    check(t('스위치 켜면 오늘 출석 열기'),made.some(c=>c.route==='kiosk-config'&&c.body.enabled===true)&&made.some(c=>c.route==='class/open'&&c.body.classroom==='오전반'&&c.body.cutoff===80),JSON.stringify(made));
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
    check(t('업무 홈 로그인 시 자동 열기'),made.filter(c=>c.route==='class/open').length===1,JSON.stringify(made));
    await page.evaluate(()=>localStorage.setItem('stub:calls','[]'));
    await page.goto(base);
    await page.waitForSelector('#classLinks a');
    await page.waitForTimeout(300);
    check(t('같은 날 업무 홈을 다시 열면 반복 안 함'),!(await calls()).some(c=>c.route==='class/open'));
    // 켜 둔 업무 홈: 다시 볼 때 오늘 기록이 없으면(밤새 켜 두어 날짜가 바뀜) 자동 열기, 같은 날은 반복 안 함
    await page.evaluate(()=>{localStorage.setItem('stub:calls','[]');localStorage.removeItem('attendance-auto:시연');document.dispatchEvent(new Event('visibilitychange'));});
    await page.waitForFunction(()=>JSON.parse(localStorage.getItem('stub:calls')||'[]').some(c=>c.route==='class/open'));
    check(t('켜 둔 업무 홈: 날짜가 바뀌면 다시 볼 때 자동 열기'),(await calls()).filter(c=>c.route==='class/open').length===1);
    await page.evaluate(()=>{localStorage.setItem('stub:calls','[]');document.dispatchEvent(new Event('visibilitychange'));});
    await page.waitForTimeout(300);
    check(t('켜 둔 업무 홈: 같은 날 다시 볼 때 반복 안 함'),!(await calls()).some(c=>c.route==='class/open'));
    await page.evaluate(()=>{localStorage.setItem('stub:kiosk','0');localStorage.setItem('stub:calls','[]');localStorage.removeItem('attendance-auto:시연');});
    await page.goto(base);
    await page.waitForSelector('#classLinks a');
    await page.waitForTimeout(300);
    check(t('태블릿 꺼진 분원은 자동 열기 안 함'),!(await calls()).length);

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
    await page.click('#rows button[data-id=S0001]');
    await page.waitForSelector('#code[open]');
    check(t('입실번호 안내: 이름 입실 학생'),(await page.textContent('#pin-tail')).includes('입실번호로는 입실되지 않습니다'));
    await page.click('#code button');
    await page.click('#tail-setting summary');
    // 엑셀 파일로 불러오기: 제목 줄 아래 머리글, 보호자 번호 열은 건너뜀, 숫자 셀(앞자리 0 빠짐)도 끝 4자리
    await page.setInputFiles('#tail-file',{name:'명단.xlsx',mimeType:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      buffer:xlsx([['오전반 명단'],['학생번호','이름','보호자 연락처','휴대폰'],['S0001','가상하나','000-0000-9999','000-0000-0000'],['S0002','가상 두리','000-0000-9998',1000000001],['S0003','가상세찌','','']])});
    await page.waitForFunction(()=>document.getElementById('tail-text').value);
    const fromXlsx=await page.inputValue('#tail-text');
    check(t('엑셀 파일 불러오기'),fromXlsx==='가상하나 0000\n가상 두리 0001',JSON.stringify(fromXlsx));
    check(t('엑셀 번호 없는 학생 안내'),/2명을 읽었습니다/.test(await page.textContent('#notice'))&&/건너뜀: 가상세찌/.test(await page.textContent('#notice')));
    check(t('엑셀: 읽은 열 이름 안내'),/"휴대폰" 열에서/.test(await page.textContent('#notice')));
    // 보호자 번호 열만 있거나 번호 열이 여럿이면 추측하지 않는다
    await page.setInputFiles('#tail-file',{name:'보호자.xlsx',mimeType:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      buffer:xlsx([['이름','어머니 휴대폰'],['가상하나','000-0000-7777']])});
    await page.waitForFunction(()=>/학생 본인 전화번호 열/.test(document.getElementById('notice').textContent));
    check(t('엑셀: 보호자 번호만 있으면 거부'),(await page.inputValue('#tail-text'))===fromXlsx);
    await page.setInputFiles('#tail-file',{name:'여러열.xlsx',mimeType:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      buffer:xlsx([['이름','휴대폰','연락처2'],['가상하나','000-0000-7777','000-0000-6666']])});
    await page.waitForFunction(()=>/전화번호 열이 여러 개/.test(document.getElementById('notice').textContent));
    check(t('엑셀: 번호 열이 여럿이면 거부'),(await page.inputValue('#tail-text'))===fromXlsx);
    // 머리글 없는 CSV(BOM)
    await page.setInputFiles('#tail-file',{name:'명단.csv',mimeType:'text/csv',buffer:Buffer.from('\uFEFF가상하나,"000-0000-0002"\r\n가상두리,000-0000-0003\r\n')});
    await page.waitForFunction(()=>document.getElementById('tail-text').value.includes('0002'));
    check(t('CSV 파일 불러오기(머리글 없음)'),(await page.inputValue('#tail-text'))==='가상하나 0002\n가상두리 0003');
    await page.setInputFiles('#tail-file',{name:'old.xls',mimeType:'application/vnd.ms-excel',buffer:Buffer.from('x')});
    await page.waitForFunction(()=>/xlsx/.test(document.getElementById('notice').textContent));
    check(t('구형 xls 안내'),/다른 이름으로 저장/.test(await page.textContent('#notice')));
    await page.fill('#tail-text','가상두리 000-0000-0001\n없는이름 0002\n가상세찌');
    await page.click('#save-tails');
    await page.waitForFunction(()=>/입실 확인/.test(document.getElementById('notice').textContent));
    const tailNote=await page.textContent('#notice');
    check(t('뒷자리 일괄 저장 결과'),tailNote.includes('반에 없는 이름: 없는이름')&&tailNote.includes('뒷자리 없음: 가상세찌')&&tailNote.includes('이름·뒷자리가 같아 입실번호로 입실: 가상세찌'),tailNote);
    const sent=await page.evaluate(()=>JSON.parse(localStorage.getItem('stub:tails')||'null'));
    check(t('뒷자리 일괄 요청'),sent?.classroom==='오전반'&&sent.text.includes('가상두리'));
    check(t('반 출석부 가로 넘침 없음(등록 열림)'),await overflow()<=0);
    await shot('반출석부-뒷자리');

    check(t('스크립트 오류 없음'),!errors.length,errors.join(' | '));
    await context.close();
  }
}finally{
  await browser.close();
  server.close();
  await rm(root,{recursive:true,force:true});
}
for(const r of results)console.log((r.ok?'PASS ':'FAIL ')+r.name+(r.ok||!r.detail?'':' — '+r.detail));
const failed=results.filter(r=>!r.ok).length;
console.log(`\n${results.length-failed}/${results.length} 통과`);
process.exit(failed?1:0);
