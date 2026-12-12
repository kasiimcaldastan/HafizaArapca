import { readFileSync } from 'fs'

const norm = s => s.toLocaleLowerCase('tr').replace(/[.,!?;:()\/\\-]/g, ' ')
let issues = 0
for (let lvl = 3; lvl <= 15; lvl++) {
  const path = `./tools/level-${lvl}-content.json`
  const c = JSON.parse(readFileSync(path, 'utf8'))
  const verbs = JSON.parse(readFileSync(`./tools/verbs-level-${lvl}.json`, 'utf8'))
  if (c.length !== 30) { console.log(`L${lvl} count ${c.length}`); issues++ }
  for (let i = 0; i < c.length; i++) {
    const e = c[i]
    const v = verbs[i]
    if (!e.meaning?.trim()) { console.log(`L${lvl}[${i}] empty meaning`); issues++ }
    if (!e.keyword?.trim()) { console.log(`L${lvl}[${i}] empty keyword`); issues++ }
    if (!e.story?.trim()) { console.log(`L${lvl}[${i}] empty story`); issues++ }
    if (e.story?.includes('"')) { console.log(`L${lvl}[${i}] double quote in story`); issues++ }
    const kw = norm((e.keyword || '').split(' ')[0])
    const st = norm(e.story || '')
    const stem = kw.replace(/[a-züöçı]/g, '') ? kw.slice(0, Math.max(3, kw.length - 2)) : kw
    if (!st.includes(stem)) { console.log(`L${lvl}[${i}] kw stem '${stem}' missing | kw=${kw} | v=${v.tr}`); issues++ }
  }
}
console.log(issues === 0 ? 'ALL L3-L15 CONTENT VALID' : `ISSUES: ${issues}`)
