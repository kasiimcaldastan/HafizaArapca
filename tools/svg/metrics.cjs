// Lookup of measured motif boxes (from bbox.json) with a small fallback.
const fs = require('fs')
const path = require('path')

let RAW = {}
try {
  RAW = JSON.parse(fs.readFileSync(path.join(__dirname, 'bbox.json'), 'utf8'))
} catch (e) {
  RAW = {}
}

const key = (lib, name) => lib + ':' + name

function box(lib, name) {
  return RAW[key(lib, name)] || null
}

// Some motifs are drawn around an arbitrary origin; anchor them to their own
// bottom edge so the call site only has to pick a ground line.
function anchor(ref) {
  const [lib, name] = ref
  const b = box(lib, name)
  return b ? { b, bottom: b.y + b.h } : null
}

module.exports = { box, anchor, RAW }
