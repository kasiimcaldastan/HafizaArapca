// Probe why 196 fails in regen filter.
const fs = require('fs')
const path = require('path')
const uthmani = require('./uthmani.json')
const strip = s => s
  .replace(/[ً-ٰٟۖ-ۭـّْ]/g, '')
  .replace(/[آأإٱ]/g, 'ا')
  .replace(/ى/g, 'ي').replace(/ة/g, 'ه')

function inOrder(root, text, maxGap = 1) {
  if (root.length < 3) return text.includes(root)
  if (text.includes(root)) return true
  for (const word of text.split(' ')) {
    if (word.length < root.length) continue
    let ri = 0, gap = 0
    for (const ch of word) {
      if (ch === root[ri]) { ri++; gap = 0; if (ri === root.length) return true } else if (++gap > 1) break
    }
  }
  return false
}

const root = 'حوط'
for (const [s, list] of Object.entries(uthmani)) {
  for (const v of list) {
    const t = strip(v.text)
    if (t.includes('حيط') || t.includes('حاط') || t.includes('محاط')) {
      console.log(s, v.verse, 'match=', inOrder(root, t), '::', t.slice(0, 50))
    }
  }
}
