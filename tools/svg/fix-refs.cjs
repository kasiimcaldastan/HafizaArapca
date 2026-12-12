// Rewrites motif refs in rules.cjs to the library that actually exports them.
const fs = require('fs')
const path = require('path')

const libs = {
  m: require('./motifs.cjs'),
  n: require('./motifs2.cjs'),
  p3: require('./motifs3.cjs'),
  p4: require('./motifs4.cjs'),
  p5: require('./motifs5.cjs')
}

const file = path.join(__dirname, 'rules.cjs')
let src = fs.readFileSync(file, 'utf8')

const seen = []
src = src.replace(/\['(m|n|p3|p4|p5)', '([A-Za-z0-9_]+)'/g, (all, lib, name) => {
  if (typeof libs[lib]?.[name] === 'function') return all
  const found = Object.entries(libs).find(([, L]) => typeof L[name] === 'function')
  if (!found) {
    seen.push('UNRESOLVED ' + lib + ':' + name)
    return all
  }
  seen.push(`${lib}:${name} -> ${found[0]}:${name}`)
  return `['${found[0]}', '${name}'`
})

fs.writeFileSync(file, src)
console.log(seen.length ? seen.join('\n') : 'all refs already correct')
