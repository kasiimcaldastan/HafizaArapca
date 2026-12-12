const fs = require('fs')
const path = require('path')
const U = JSON.parse(fs.readFileSync(path.join(__dirname,'uthmani.json'),'utf8'))
const T = JSON.parse(fs.readFileSync(path.join(__dirname,'turkish.json'),'utf8'))
const SN = require('./surah-names.cjs')
const d = JSON.parse(fs.readFileSync(path.join(__dirname,'..','public','data.json'),'utf8'))

const strip = s => (s||'')
  .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,'')
  .replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')

const verses = []
for (const [ch, list] of Object.entries(U)) {
  const tl = T[ch]
  list.forEach((v,i) => verses.push({ s:+ch, a:v.verse, text:v.text,
    tr: tl && tl[i] ? tl[i].text.replace(/\[[0-9]+\]/g,'').trim() : '' }))
}
const PREF = ['','و','ف','ب','ل','ك','س','ي','ت','أ','ن','م','ء','وال','فال','بال','كال','لل','وا','فا','با','وم','فم','است','فاست','واست','باست','يست','تست','ين','تن','ان','ات','وت']
function cands(word){
  const stem = strip(word)
  const out=[]
  for(const v of verses){
    const t = strip(v.text)
    for(const p of PREF){
      if(t.includes(p+stem)){ out.push({...v, pref:p}); break }
    }
  }
  return out.sort((x,y)=>x.text.length-y.text.length)
}
const rows=[]
for(const l of d.levels)for(const w of l.words){
  const word=strip(w.arabic), verse=strip(w.verseArabic)
  if(!(word && verse.includes(word))) rows.push({lv:l.level,w})
}
for(const {lv,w} of rows){
  const cs = cands(w.arabic)
  console.log('\n### '+w.id+' L'+lv+' '+w.arabic+' | '+w.transliteration+' | '+w.meaning+' | cur='+w.verseReference)
  if(!cs.length){ console.log('   NO CANDIDATES'); continue }
  cs.slice(0,6).forEach(c=>console.log('   - '+SN[c.s]+' '+c.a+' [len '+c.text.length+'] '+c.text+' :: '+c.tr))
}
