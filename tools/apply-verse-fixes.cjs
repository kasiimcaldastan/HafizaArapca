const fs = require('fs')
const path = require('path')
const U = JSON.parse(fs.readFileSync(path.join(__dirname,'uthmani.json'),'utf8'))
const T = JSON.parse(fs.readFileSync(path.join(__dirname,'turkish.json'),'utf8'))
const SN = require('./surah-names.cjs')

// id -> [surah, ayah]  (chosen so the exact word form / clear root appears)
const FIX = {
  10:[53,11], 61:[48,3], 166:[8,10], 190:[22,22], 237:[12,31], 254:[37,159],
  260:[28,6], 268:[3,33], 287:[2,100], 300:[72,16], 303:[37,145], 313:[2,26],
  317:[29,48], 319:[23,61], 320:[4,40], 328:[27,59], 348:[24,50], 350:[3,114],
  351:[2,245], 357:[68,19], 375:[39,73], 377:[18,51], 391:[53,17], 405:[13,20],
  427:[2,283], 433:[6,111], 447:[2,148], 456:[9,108],
  // 419: same ayah 16:25, but stored text was truncated -> refill
  419:[16,25]
}

function pick(s,a){
  const list = U[String(s)]; if(!list) throw new Error('no surah '+s)
  const v = list.find(x=>x.verse===a); if(!v) throw new Error('no ayah '+s+':'+a)
  const tl = T[String(s)]; const t = tl && tl.find(x=>x.verse===a)
  return { text:v.text, tr: t ? t.text.replace(/\[[0-9]+\]/g,'').trim() : '', ref: SN[s]+' Suresi, '+a }
}

for(const f of ['public/data.json','dist/data.json']){
  const p = path.join(__dirname,'..',f)
  const d = JSON.parse(fs.readFileSync(p,'utf8'))
  let n=0
  for(const l of d.levels) for(const w of l.words){
    if(!(w.id in FIX)) continue
    const [s,a] = FIX[w.id]
    const {text,tr,ref} = pick(s,a)
    if(!tr){ console.error('  WARN no TR for',w.id,s+':'+a); }
    w.verseArabic = text
    w.verseTurkish = tr || w.verseTurkish
    w.verseReference = ref
    n++
  }
  fs.writeFileSync(p, JSON.stringify(d,null,2)+'\n','utf8')
  console.log(f,'updated',n)
}
