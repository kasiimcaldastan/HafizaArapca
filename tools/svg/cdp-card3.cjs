const http=require('http'),{spawn}=require('child_process'),fs=require('fs')
const CHROME='C:/Program Files/Google/Chrome/Application/chrome.exe',PORT=9336
const chrome=spawn(CHROME,['--headless=new','--disable-gpu','--hide-scrollbars',`--remote-debugging-port=${PORT}`,'--user-data-dir=C:/tmp/cdp-prof3','--window-size=1280,1000','about:blank'],{stdio:'ignore'})
const get=p=>new Promise((res,rej)=>http.get({host:'127.0.0.1',port:PORT,path:p},r=>{let d='';r.on('data',c=>d+=c);r.on('end',()=>res(JSON.parse(d)))}).on('error',rej))
;(async()=>{
 let tabs;for(let i=0;i<40;i++){try{tabs=await get('/json');break}catch(e){await new Promise(r=>setTimeout(r,150))}}
 const page=tabs.find(t=>t.type==='page');const ws=new WebSocket(page.webSocketDebuggerUrl);let id=0;const pend=new Map()
 const send=(m,p={})=>new Promise(res=>{const i2=++id;pend.set(i2,res);ws.send(JSON.stringify({id:i2,method:m,params:p}))})
 await new Promise(r=>ws.addEventListener('open',r));ws.addEventListener('message',e=>{const j=JSON.parse(e.data);if(j.id&&pend.has(j.id)){pend.get(j.id)(j.result);pend.delete(j.id)}})
 await send('Page.enable');await send('Runtime.enable');await send('Page.navigate',{url:'http://localhost:5199/'})
 await new Promise(r=>setTimeout(r,4000))
 await send('Runtime.evaluate',{expression:`document.querySelector('main button').click()`})
 await new Promise(r=>setTimeout(r,1200))
 for(let k=0;k<2;k++){await send('Runtime.evaluate',{expression:`document.querySelector('footer button.flex-1').click()`});await new Promise(r=>setTimeout(r,900))}
 const r=await send('Runtime.evaluate',{expression:`JSON.stringify({step:document.querySelector('main p')?.innerText, verse:document.querySelector('.verse-panel .font-arabic')?.innerText, ls:getComputedStyle(document.querySelector('.verse-panel .font-arabic')).letterSpacing, lh:getComputedStyle(document.querySelector('.verse-panel .font-arabic')).lineHeight, fs:getComputedStyle(document.querySelector('.verse-panel .font-arabic')).fontSize, bg:getComputedStyle(document.querySelector('.verse-panel')).backgroundColor, dir:getComputedStyle(document.querySelector('.verse-panel .font-arabic')).direction})`,returnByValue:true})
 console.log(r.result.value)
 const {data}=await send('Page.captureScreenshot',{format:'png'});fs.writeFileSync('tools/svg/card3-desktop.png',Buffer.from(data,'base64'))
 ws.close();chrome.kill();process.exit(0)})().catch(e=>{console.error(e);chrome.kill();process.exit(1)})
