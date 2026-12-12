// Precisely find short ayat containing the exact inflected words for the 4 stubborn words.
const fs = require('fs')
const uthmani = require('./uthmani.json')
const turkish = require('./turkish.json')
const strip = s => s
  .replace(/[ً-ٰٟۖ-ۭـّْ]/g, '')
  .replace(/[آأإٱ]/g, 'ا')
  .replace(/ى/g, 'ي').replace(/ة/g, 'ه')

const targets = [
  [51, /غفر|يغفر|نغفر/],
  [107, /بعث|يبعث|نبعث|انبعث|نبعثت/],
  [181, /ضرر|يضر|نضر/],
  [462, /عصم|يعصم|نعصم|فتنعصم/],
]
for (const [id, re] of targets) {
  console.log('=== id', id, re)
  let n = 0
  for (const [s, list] of Object.entries(uthmani)) {
    for (const v of list) {
      const t = strip(v.text)
      if (re.test(t) && v.text.length <= 100) {
        const tr = (turkish[s] || []).find(x => x.verse === v.verse)
        console.log(' ', s + ':' + v.verse, '::', t.slice(0, 60))
        if (++n >= 4) break
      }
    }
    if (n >= 4) break
  }
}
