const M = require('./motifs.cjs')
const N = require('./motifs2.cjs')
const P3 = require('./motifs3.cjs')
const P4 = require('./motifs4.cjs')
const P5 = require('./motifs5.cjs')
const { scene } = require('./engine.cjs')
const MTR = require('./metrics.cjs')
const { r, c, e, path, line } = M

const LIB = { m: M, n: N, p3: P3, p4: P4, p5: P5 }

const get = (ref) => {
  if (typeof ref === 'function') return ref
  const [lib, name] = ref
  const fn = LIB[lib] && LIB[lib][name]
  if (typeof fn !== 'function') throw new Error('missing motif ' + lib + ':' + name)
  return fn
}
const m = (ref, opts = {}) => ({ m: get(ref), ...opts })

const at = (x, y, s, inner) => `<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`
const sparkle = (x, y, s, fill = '#ffe08a') =>
  `<g transform="translate(${x} ${y}) scale(${s})">${path('M0 -12 L3 -3 L12 0 L3 3 L0 12 L-3 3 L-12 0 L-3 -3 Z', fill)}</g>`

const hs = (slug) => {
  let h = 2166136261
  for (let i = 0; i < slug.length; i++) h = (h ^ slug.charCodeAt(i)) * 16777619
  return (h >>> 0) / 4294967295
}

const LAYOUTS = [
  { heroX: 200, leftX: 92, rightX: 308, heroH: 196, sideH: 118 },
  { heroX: 206, leftX: 88, rightX: 314, heroH: 184, sideH: 110 },
  { heroX: 194, leftX: 84, rightX: 316, heroH: 204, sideH: 124 },
  { heroX: 210, leftX: 98, rightX: 300, heroH: 190, sideH: 114 },
  { heroX: 198, leftX: 82, rightX: 318, heroH: 200, sideH: 104 }
]

const PERSON = (ref) => ref && (ref[0] === 'm' && (ref[1] === 'person' || ref[1] === 'child'))
// engine takes `s` as an explicit scale and `y` as the motif origin, so both the
// scale and the vertical offset come from the measured box: fit the visual
// height, then push the motif's own bottom edge onto the ground line.
// Fit a motif into a max-width/max-height box so wide props (river, mountain)
// don't blow up when only their height is normalised.
const fitScale = (b, maxW, maxH) => {
  if (!b) return 1
  const sw = maxW / Math.max(b.w, 1)
  const sh = maxH / Math.max(b.h, 1)
  return Math.min(sw, sh)
}

function place(ref, ground, maxW, maxH) {
  const [lib, name, extra = {}] = ref
  const fn = get([lib, name])
  const b = MTR.box(lib, name)
  const s = extra.s ?? fitScale(b, extra.maxW ?? maxW, extra.maxH ?? maxH)
  const bottom = b ? b.y + b.h : 0
  const y = extra.y ?? ground - bottom * s
  return { m: fn, s, extra, y }
}

function slot(parts, key, ref, x, maxW, maxH, ground) {
  if (!ref) return
  const sl = place(ref, ground, maxW, maxH)
  const opts = { ...sl.extra }
  delete opts.h
  delete opts.s
  delete opts.y
  delete opts.maxW
  delete opts.maxH
  parts[key] = { m: sl.m, ...opts, x: opts.x ?? x, y: sl.y, s: sl.s }
}

function render(spec, p, slug) {
  const rand = hs(slug)
  const L = LAYOUTS[Math.floor(rand * LAYOUTS.length) % LAYOUTS.length]
  const parts = { bg: { ...(spec.bg || {}) } }

  if (!('sunX' in parts.bg)) parts.bg.sunX = rand > 0.5 ? 322 : 78
  if (!('sunY' in parts.bg)) parts.bg.sunY = 50 + Math.round(rand * 20)

  const heroPerson = spec.hero && PERSON(spec.hero)
  if (spec.hero) {
    const maxH = spec.heroH ?? (heroPerson ? L.heroH : 172)
    const maxW = spec.heroW ?? (heroPerson ? 130 : 240)
    const sl = place(spec.hero, 250, maxW, maxH)
    const opts = { ...sl.extra }
    delete opts.h
    delete opts.s
    delete opts.y
    delete opts.maxW
    delete opts.maxH
    if (heroPerson) opts.pose = opts.pose || spec.pose || 'stand'
    parts.hero = { m: sl.m, ...opts, x: opts.x ?? L.heroX, y: sl.y, s: sl.s }
  }

  // Side props sit slightly lower so they never crowd the hero's head.
  const sidePerson = (ref) => (PERSON(ref) ? 138 : spec.sideH ?? L.sideH)
  slot(parts, 'left', spec.left, L.leftX, 124, sidePerson(spec.left), spec.leftY ?? 256)
  slot(parts, 'right', spec.right, L.rightX, 124, sidePerson(spec.right), spec.rightY ?? 256)

  if (spec.back) parts.back = (pp) => at(spec.backX ?? 200, spec.backY ?? 238, spec.backS ?? 1, get(spec.back)(pp))
  if (spec.front) parts.front = (pp) => at(spec.frontX ?? 200, spec.frontY ?? 248, spec.frontS ?? 1, get(spec.front)(pp))

  const deco = []
  if (spec.glow) {
    deco.push(sparkle(60 + Math.round(rand * 70), 50 + Math.round(rand * 24), 0.5 + rand * 0.45, spec.glowFill || '#ffe08a'))
    deco.push(sparkle(340 - Math.round(rand * 70), 92 + Math.round(rand * 34), 0.4 + rand * 0.35, spec.glowFill || '#ffe08a'))
  }
  if (spec.deco2) deco.push(at(200, 246, 1.15, get(spec.deco2)(p)))
  if (spec.deco) deco.push(spec.deco(p))
  if (deco.length) parts.deco = deco.join('')

  parts.heroH = spec.heroH ?? L.heroH
  parts.sideH = spec.sideH ?? L.sideH
  return scene(p, parts)
}

function make(map) {
  const out = {}
  for (const [slug, spec] of Object.entries(map)) out[slug] = (p) => render(spec, p, slug)
  return out
}

module.exports = { make, render, m, at, sparkle, get, hs, LAYOUTS, LIB, r, c, e, path, line }
