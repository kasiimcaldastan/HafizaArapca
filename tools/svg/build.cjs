const fs = require('fs')
const path = require('path')
const { palette } = require('./palette.cjs')

const ROOT = path.resolve(__dirname, '../..')
const DATA = path.join(ROOT, 'public/data.json')
const IMAGES = path.join(ROOT, 'public/images')

const generated = require('./scenes-generated.cjs')

const registry = {
  1: require('./scenes-l1.cjs'),
  2: require('./scenes-l2.cjs')
}
for (const lv of Object.keys(generated)) {
  if (!registry[lv]) registry[lv] = generated[lv]
}

const data = JSON.parse(fs.readFileSync(DATA, 'utf8'))

const args = process.argv.slice(2)
const onlyLevel = args.find((a) => a.startsWith('--level='))?.split('=')[1]
const preview = args.includes('--preview')

let written = 0
const report = []
const missing = []

for (const level of data.levels) {
  if (onlyLevel && String(level.level) !== onlyLevel) continue
  const scenes = registry[level.level]
  const p = palette(level.level)
  for (const word of level.words) {
    const file = path.basename(word.imageUrl)
    const slug = file.replace(/\.svg$/, '')
    let svg = null
    if (scenes && scenes[slug]) svg = scenes[slug](p)
    if (!svg) {
      missing.push(`${level.level}:${slug}`)
      continue
    }
    fs.writeFileSync(path.join(IMAGES, file), svg, 'utf8')
    written++
    if (preview) report.push({ level: level.level, word, slug })
  }
}

console.log(`wrote ${written} svg`)
if (missing.length) console.log(`missing ${missing.length}: ${missing.join(', ')}`)

if (preview && report.length) {
  const cells = report
    .map(
      (x) => `<figure>
  <img src="../../public/images/${x.slug}.svg" alt="">
  <figcaption><b>${x.word.id}</b> ${x.word.keyword} <span>${x.word.meaning}</span></figcaption>
</figure>`
    )
    .join('\n')
  const html = `<!doctype html><meta charset="utf-8"><title>SVG preview</title>
<style>
body{font:14px system-ui;background:#f8fafc;margin:0;padding:24px}
h1{font-size:18px;margin:0 0 16px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:18px}
figure{margin:0;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 1px 3px #0002}
img{display:block;width:100%}
figcaption{padding:8px 10px;color:#334155}
figcaption b{color:#0f766e}
figcaption span{color:#64748b;display:block;font-size:12px}
</style>
<h1>Seviye ${onlyLevel || 'tümü'} — ${report.length} görsel</h1>
<div class="grid">${cells}</div>`
  const out = path.join(__dirname, 'preview.html')
  fs.writeFileSync(out, html)
  console.log(`preview: ${out}`)
}
