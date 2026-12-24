// 로그인 없는 학생 체험 화면(academy/preview.html) 검사. verify-academy.mjs가 함께 실행한다. 가상 데이터만 사용한다.
// 일곱 장면과 '자주 겪는 상황'을 실제로 눌러 보고, 밖으로 보내거나 브라우저에 저장하는 것이 없는지,
// 폰 안의 화면이 진짜 학생 화면(student.html)과 같은 모양인지 본다.
import {readFile} from 'node:fs/promises';
import {join} from 'node:path';

// 화면의 모든 요소를 위치·크기·색·글꼴로 적는다. host가 있으면 체험 화면의 폰 안을, 없으면 문서 전체를 적는다.
const outline=host=>{
  const inside=host&&document.querySelector(host).shadowRoot,frame=inside?inside.querySelector('.view'):document.documentElement;
  frame.scrollTop=0;  // 위에 붙는 칸(응시 차수)이 스크롤에 따라 움직이지 않게
  const at=frame.getBoundingClientRect();
  return [...(inside?inside.querySelector('x-body'):document.body).querySelectorAll('*')].filter(e=>e.tagName!=='SCRIPT').map(e=>{
    const r=e.getBoundingClientRect(),s=getComputedStyle(e),seen=r.width||r.height;
    return [e.tagName,e.id,e.className,...(seen?[r.x-at.x,r.y-at.y,r.width,r.height].map(Math.round):['안 보임']),s.color,s.backgroundColor,s.borderTopWidth,s.fontSize,s.fontWeight,e.children.length?'':e.textContent.slice(0,40)].join(' ');
  });
};
const different=(a,b)=>{const i=a.findIndex((x,n)=>x!==b[n]);return a.length===b.length&&i<0?'':'실제 '+a.length+'개 '+(a[i]||'')+' / 체험 '+b.length+'개 '+(b[i]||'');};

export async function verifyPreview({chromium,base,root,check,shots}){
  const html=await readFile(join(root,'academy/preview.html'),'utf8'),code=await readFile(join(root,'academy/preview.js'),'utf8');
  check('체험 화면: 접속 묶음을 싣지 않고 어디로도 연결하지 못하게 막음',!/academy\.js|schedule\.js/.test(html)&&html.includes("connect-src 'none'")&&html.includes("form-action 'none'"));
  check('체험 화면: 묶음에 운영 접속 정보 없음',!/firestore|googleapis|identitytoolkit|AIza|apiKey|authDomain/i.test(code));
  const browser=await chromium.launch();
  try{await Promise.all([['PC',1440,900],['태블릿',820,1180],['휴대폰',390,844]].map(size=>walk(browser,...size)));}finally{await browser.close();}

  async function walk(browser,tag,width,height){
    const t=name=>tag+' 체험 화면 · '+name,context=await browser.newContext({viewport:{width,height}}),page=await context.newPage();context.setDefaultTimeout(8000);
    const errors=[],sent=[],asked=[],seen={};
    const keep=async(name,more={})=>{seen[name]={look:await page.evaluate(outline,'#phone'),...more};};
    page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(['error','warning'].includes(m.type()))errors.push(m.text());});
    page.on('request',r=>{if(!/^\/academy\/(preview\.(html|js|css)|PretendardVariable\.woff2)$/.test(new URL(r.url()).pathname)||!r.url().startsWith(base))if(!r.url().startsWith('data:'))sent.push(r.url());});
    page.on('dialog',d=>{asked.push(d.message());d.dismiss();});
    const phone=s=>page.locator('#phone '+s),act=label=>page.click('#acts button:has-text("'+label+'")'),next=()=>page.locator('#acts button').last().click();
    const says=text=>page.waitForFunction(x=>document.getElementById('say').textContent.includes(x),text),enter=()=>phone('button[type=submit]').click(),shows=text=>phone(':text("'+text+'")').first().waitFor();
    const shot=name=>shots?page.screenshot({path:join(shots,'preview-'+tag+'-'+name+'.png')}):null;
    const wide=()=>page.evaluate(()=>{const view=document.querySelector('#phone').shadowRoot.querySelector('.view');return Math.max(document.documentElement.scrollWidth-innerWidth,view.scrollWidth-view.clientWidth);});
    try{
      await page.goto(base+'preview.html');
      check(t('로그인 없이 바로 시작'),await page.isVisible('#acts button')&&!(await page.$('input[type=password]'))&&/실제 이름과 번호는 적지/.test(await page.textContent('header')));
      const size=await page.evaluate(()=>{const v=document.querySelector('#phone').shadowRoot.querySelector('.view');return {width:v.clientWidth,height:v.clientHeight};});
      // 1 교실 QR
      await act('QR 스캔하기');await phone('#login').waitFor();
      const number=await phone('#attendance-code').inputValue();await keep('입실');
      check(t('QR로 열면 인증번호가 채워짐'),/^\d{6}$/.test(number)&&number===await page.locator('#stage #gate').textContent());
      await act('대신 적어 주기');await shot('입실');await enter();await shows('출석했습니다');await says('출석이 기록됐습니다');
      check(t('입실이 선생님 기록에 남음'),/가상하나 입실 → 출석/.test(await page.textContent('#log')));
      // 2 시험과 재시험
      await next();await act('선생님이 시험 열기');await phone('#start').click();await phone('#exam').waitFor();await act('4개 틀리게');
      const words=()=>phone('#exam legend').allTextContents(),before=await words();
      check(t('시험지 10문항이 폰 폭 안에 들어감'),before.length===10&&await wide()<=0);
      await keep('시험',{state:await page.evaluate(stateOf),marked:await phone('#exam').evaluate(f=>[...f.querySelectorAll('fieldset')].map(s=>[...s.querySelectorAll('input')].findIndex(i=>i.checked)))});
      await shot('시험');await enter();await says('60점이라 재시험');
      await keep('채점 결과',{state:await page.evaluate(stateOf)});
      check(t('60점이면 틀린 단어 4개와 재시험 안내'),/60/.test(await phone('.result-score').textContent())&&/틀린 단어 4개/.test(await page.textContent('#log')));
      await shot('재시험');await phone('#start').click();await phone('#exam').waitFor();
      check(t('재시험은 문항이 새로 나옴'),String(await words())!==String(before));
      await act('모두 맞게');await enter();await says('통과했습니다');
      // 3 오답 복습
      await next();await page.locator('#stage .paper table').first().waitFor();
      check(t('복습 문구와 복습지에 틀린 단어 4개'),(await page.locator('#stage .paper table').first().locator('tbody tr').count())===4&&/어휘 오답 복습/.test(await phone('.bubble').textContent())&&await wide()<=0);
      await shot('복습');
      // 4 다음 날
      await next();await act('QR 스캔하기');check(t('다음 날에는 이름과 뒷자리가 채워져 있음'),await phone('#name').inputValue()==='가상하나'&&await phone('#tail').inputValue()==='0001');
      await enter();await says('이틀째 출석');
      // 5 입구 태블릿
      await next();await page.locator('#stage #qr[src^="data:"]').waitFor();await shot('태블릿');await act('QR 스캔하기');
      check(t('기억한 폰은 이름 버튼 하나로 입실'),/가상하나 학생으로 입실/.test(await phone('button[type=submit]').textContent())&&!(await phone('#name').isVisible()));
      await enter();await says('자기 반 출석으로');
      // 6 입시 일정
      await next();await phone('#monthGrid button').first().waitFor();
      check(t('입시 일정: 겹친 시험을 맨 위에 알림'),/시험 시간 겹침/.test(await phone('x-body').textContent())&&await wide()<=0);await shot('일정');
      check(t('실제 전체 일정으로 가는 링크'),await page.getAttribute('#acts a','href')==='../schedule/');
      check(t('화면이 옆으로 넘치지 않음'),await wide()<=0);
      // 7 자주 겪는 상황
      await next();
      const trial=async(name,f)=>{await page.click('#cases button:has-text("'+name+'")');await f();};
      await trial('잘못 적음',async()=>{await enter();await says('그대로 남아');check(t('잘못 적으면 이유를 알리고 적은 값을 남김'),/찾지 못했습니다/.test(await phone('#notice').textContent())&&await phone('#name').inputValue()==='가상하나');await act('바르게 고치기');await enter();await says('바로 입실됐습니다');});
      await trial('시간이 지난 QR',async()=>{await phone('#login').waitFor();await enter();await says('다시 스캔하세요');await act('QR 스캔하기');await says('다시 적지 않아도');check(t('지난 QR은 다시 스캔하면 바로 입실'),true);});
      await trial('뒷자리가 등록되지',async()=>{await act('입실번호로 적기');await enter();await says('입실번호로 입실했습니다');check(t('뒷자리가 없는 학생은 입실번호로 입실'),true);});
      await trial('친구가 내 폰을',async()=>{await act('가상둘로 바꿔 적기');await enter();await says('이 폰이 기억하는 학생은 가상하나');check(t('빌린 폰은 학생을 바꿀지 물어봄'),asked.length===1&&/가상둘 학생으로 바꿀까요/.test(asked[0]),asked.join(' | '));});
      await trial('시험 중에 새로고침',async()=>{await act('5문제 풀기');await says('5문제를 풀었습니다');await act('폰 새로고침');await page.waitForTimeout(300);await says('5문제를 풀었습니다');check(t('새로고침해도 고른 답이 남음'),(await phone('#exam input:checked').count())===5);});
      await trial('낮에 반을 옮김',async()=>{await act('가상 B반으로');await says('반이 바뀌었다고');await act('QR 스캔하기');await enter();await says('새 반인 가상 B반');await shows('체험분원 가상 B반');check(t('반을 옮긴 학생은 새 반에 입실'),true);});
      await trial('수업이 끝남',async()=>{await act('선생님이 수업 마감');await says('마감됐다고');check(t('마감하면 결석이 저절로 기록됨'),/결석 자동 기록 가상둘, 가상셋, 가상넷/.test(await page.textContent('#log')));});
      // 진짜 폰으로 QR을 찍어 들어온 주소
      await page.goto(base+'kiosk.css');await page.goto(base+'preview.html#scan=class&code=123456');await phone('#login').waitFor();
      check(t('QR로 옮겨 온 폰은 인증번호가 채워진 채 시작'),await phone('#attendance-code').inputValue()==='123456');
      await page.goto(base+'kiosk.css');await page.goto(base+'preview.html#scan=tablet&code=0a1b');await phone('button[type=submit]').waitFor();
      check(t('입구 태블릿 QR로 옮겨 온 폰도 바로 입실 화면'),/가상하나 학생으로 입실/.test(await phone('button[type=submit]').textContent()));
      check(t('이 브라우저에 저장한 것 없음'),await page.evaluate(async()=>!localStorage.length&&!sessionStorage.length&&!document.cookie&&!(await indexedDB.databases()).length));
      check(t('밖으로 보낸 요청 없음'),!sent.filter(u=>!u.endsWith('/kiosk.css')).length,sent.join(' '));
      check(t('스크립트 오류 없음'),!errors.length,errors.join(' | '));
      if(tag==='PC')await alike({context,t,number,seen,size});
    }catch(e){await shot('멈춤');check(t('검사가 중간에 멈춤'),false,String(e.message).split('\n').slice(0,3).join(' ')+' | 안내: '+await page.textContent('#say').catch(()=>''));}
    await context.close();
  }

  // 같은 내용을 진짜 학생 화면(폰 안쪽과 같은 크기의 창)에 넣고, 요소 하나하나의 위치·크기·색을 견준다.
  async function alike({context,t,size,number,seen}){
    const page=await context.newPage();await page.setViewportSize(size);
    await page.route('**/academy.js*',r=>r.fulfill({contentType:'text/javascript',body:'window.Academy={entryKey:(n,t)=>"n:"+n+":"+t,api:async path=>path.endsWith("join")?{token:"t",state:window.given}:window.given}'}));
    for(const [name,shown] of Object.entries(seen)){
      await page.goto(base+'kiosk.css');await page.evaluate(()=>{localStorage.clear();sessionStorage.clear();});
      await page.goto(base+'student.html?'+new URLSearchParams({branch:'체험분원',room:'a'.repeat(40),v:'2'})+'#code='+number);await page.waitForSelector('#login');
      if(shown.state){
        await page.evaluate(s=>{window.given={...s,room:'a'.repeat(40)};},shown.state);await page.fill('#name','가상하나');await page.fill('#tail','0001');await page.click('#login button[type=submit]');await page.waitForSelector('.testmeta,.result-score');
        await page.evaluate(marked=>{const form=document.getElementById('exam');if(!form)return;[...form.querySelectorAll('fieldset')].forEach((s,i)=>{s.querySelectorAll('input')[marked[i]].checked=true;});form.dispatchEvent(new Event('change'));},shown.marked);
      }
      const gap=different(await page.evaluate(outline,''),shown.look);
      check(t(name+' 화면이 진짜 학생 화면과 같은 모양'),!gap,gap);
    }
  }
}
// 폰에 그려진 내용에서, 진짜 학생 화면이 서버에서 받는 값을 되짚는다.
const stateOf=()=>{
  const root=document.querySelector('#phone').shadowRoot,all=s=>[...root.querySelectorAll(s)],text=s=>root.querySelector(s)?.textContent||'';
  const [classLabel,day]=text('.over').split(' · '),times=text('.lead').match(/\d\d:\d\d/g).map(x=>day+'T'+x+':00'),score=parseInt(text('.result-score'));
  return {id:text('.lead small'),name:text('.lead b'),day,classLabel,title:'어휘 데일리',opened:true,count:10,cutoff:80,pending:false,arrived:times[0],submitted:times[1]||null,scores:score>=0?[score]:[],
    review:all('.review-list li').map(li=>({word:li.querySelector('b').textContent,answer:li.querySelector('span').textContent.slice(3),chosen:li.querySelector('small').textContent.slice(4)})),
    attempt:root.querySelector('#exam')?{id:1,number:1,questions:all('#exam fieldset').map(f=>({word:f.querySelector('legend').lastChild.textContent,choices:[...f.querySelectorAll('label')].map(l=>l.textContent)}))}:null};
};
