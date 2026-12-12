// Probe for أكل (eat) verses
const fs = require('fs')
const uthmani = require('./uthmani.json')
const strip = s => s
  .replace(/[ً-ٰٟۖ-ۭـّْ]/g, '')
  .replace(/[آأإٱ]/g, 'ا')
  .replace(/ى/g, 'ي').replace(/ة/g, 'ه')
for (const [s, list] of Object.entries(uthmani)) {
  for (const v of list) {
    const t = strip(v.text)
    if (/اكل|كلوا|يكلون|اكلكم|طعام/.test(t)) console.log(s, v.verse, t.slice(0, 60))
  }
}
