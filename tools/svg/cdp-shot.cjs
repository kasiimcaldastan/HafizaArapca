const http = require('http')
const fs = require('fs')
const { spawn } = require('child_process')
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const PORT = 9333
const shot = process.argv[2] || 'tools/svg/card1.png'
const url = process.argv[3] || 'http://localhost:5199/'
const actions = process.argv[4] || ''   // e.g. "click=button"

const chrome = spawn(CHROME, [
  '--headless=new','--disable-gpu','--hide-scrollbars',
  `--remote-debugging-port=${PORT}`,'--user-data-dir=C:/tmp/cdp-prof',
  '--window-size=430,932','about:blank'
], { stdio: 'ignore' })

const get = (path) => new Promise((res, rej) => {
  http.get({ host: '127.0.0.1', port: PORT, path }, (r) => {
    let d=''; r.on('data',c=>d+=c); r.on('end',()=>res(JSON.parse(d)))
  }).on('error', rej)
})

;(async () => {
  let tabs
  for (let i=0;i<40;i++){ try{ tabs = await get('/json'); break }catch(e){ await new Promise(r=>setTimeout(r,150)) } }
  const page = tabs.find(t=>t.type==='page')
  const ws = new WebSocket(page.webSocketDebuggerUrl)
  let id=0; const pending=new Map()
  const send=(method,params={})=>new Promise((res)=>{const mid=++id;pending.set(mid,res);ws.send(JSON.stringify({id:mid,method,params}))})
  await new Promise(r=>ws.addEventListener('open',r))
  ws.addEventListener('message',(ev)=>{const j=JSON.parse(ev.data); if(j.id&&pending.has(j.id)){pending.get(j.id)(j.result);pending.delete(j.id)}})
  await send('Page.enable')
  await send('Runtime.enable')
  await send('Page.navigate',{url})
  await new Promise(r=>setTimeout(r,3500))
  // optional click of the first level card
  if (actions.includes('click')) {
    await send('Runtime.evaluate',{expression:`document.querySelector('main button')?.click()`})
    await new Promise(r=>setTimeout(r,1500))
    for (let i=0;i<2;i++){
      await send('Runtime.evaluate',{expression:`document.querySelector('footer button.flex-1')?.click()`})
      await new Promise(r=>setTimeout(r,1200))
    }
  }
  const {data} = await send('Page.captureScreenshot',{format:'png'})
  fs.writeFileSync(shot, Buffer.from(data,'base64'))
  console.log('saved',shot)
  ws.close(); chrome.kill()
  process.exit(0)
})().catch(e=>{console.error(e);chrome.kill();process.exit(1)})
