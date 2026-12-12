const M = require('./motifs.cjs')
const N = require('./motifs2.cjs')
const { scene } = require('./engine.cjs')
const { r, c, e, path, line } = M

const m = (fn, opts = {}) => ({ m: fn, ...opts })
const at = (x, y, s, inner) => `<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`
const sparkle = (x, y, s, fill = '#ffe08a') =>
  `<g transform="translate(${x} ${y}) scale(${s})">${path(
    'M0 -12 L3 -3 L12 0 L3 3 L0 12 L-3 3 L-12 0 L-3 -3 Z', fill)}</g>`

const board = (p) =>
  r(-52, -40, 104, 66, '#3f6b5a', 5) +
  r(-46, -34, 92, 54, '#578a72', 3) +
  path('M-30 -18 L-2 -18 M-30 -8 L10 -8 M-30 2 L-14 2', 'none', ` stroke="${p.cream}" stroke-width="4" stroke-linecap="round"`) +
  r(-52, 26, 104, 6, '#8e6540', 3)

const signpost = (p) =>
  r(-5, -50, 10, 100, '#9a6b46', 3) +
  path('M5 -44 L52 -44 L60 -32 L52 -20 L5 -20 Z', p.s) +
  path('M5 -8 L-42 -8 L-50 4 L-42 16 L5 16 Z', p.sd)

const fruit = (p) => c(0, 0, 22, '#e2604a') + path('M0 -22 Q-6 -34 4 -40 Q2 -30 6 -24 Z', '#6f9e5f')

const hillBack = (p, y = 250, s = 1) => at(200, y, s, M.hill(p, 400))

const L1 = {
  kale: (p) => scene(p, {
    hero: m(N.castle, { s: 1.05 }),
    left: m(M.tree, { x: 70, s: 0.6 }),
    right: m(M.tree, { x: 336, s: 0.5 }),
    back: (p) => hillBack(p, 254, 0.9)
  }),
  kane: (p) => scene(p, {
    hero: m(N.kite, { x: 240, y: 168, s: 0.85 }),
    left: m(M.child, { x: 108, s: 0.55, arm: p.pl }),
    right: m(M.cloud, { x: 322, s: 0.55 }),
    deco: sparkle(64, 48, 0.8)
  }),
  amene: (p) => scene(p, {
    hero: m(M.person, { x: 200, s: 1.05, pose: 'hold' }),
    back: (p) => at(200, 232, 1.5, M.openBook(p)),
    deco: sparkle(82, 60, 0.9) + sparkle(320, 76, 0.6)
  }),
  alime: (p) => scene(p, {
    hero: m(M.person, { x: 140, s: 0.95, pose: 'raise' }),
    right: m(board, { x: 302, s: 0.8 }),
    back: (p) => at(200, 248, 0.9, N.desk(p))
  }),
  ceale: (p) => scene(p, {
    back: (p) => at(200, 206, 1.0, N.desk(p)),
    hero: m(M.person, { x: 128, s: 0.8, pose: 'hold' }),
    deco: sparkle(266, 126, 0.9) + sparkle(304, 158, 0.6) + sparkle(232, 104, 0.5)
  }),
  kefere: (p) => scene(p, {
    hero: m(N.shroud, { x: 200, s: 1.1 }),
    left: m(N.question, { x: 78, s: 0.5 }),
    deco: sparkle(320, 62, 0.55, p.pl)
  }),
  cae: (p) => scene(p, {
    hero: m(N.door, { x: 222, s: 1.0 }),
    left: m(M.person, { x: 104, s: 0.72, pose: 'reach' }),
    front: (p) => at(170, 246, 1, N.footprints(p))
  }),
  amile: (p) => scene(p, {
    back: (p) => at(200, 218, 0.95, N.table(p)),
    left: m(M.person, { x: 112, s: 0.75, pose: 'hold' }),
    right: m(M.lamp, { x: 306, s: 0.55 }),
    deco: sparkle(252, 146, 0.45)
  }),
  ata: (p) => scene(p, {
    hero: m(N.hands, { x: 196, s: 1.05 }),
    right: m(M.gift, { x: 300, s: 0.5 }),
    left: m(M.person, { x: 92, s: 0.6 })
  }),
  rea: (p) => scene(p, {
    hero: m(N.eye, { x: 200, s: 1.05 }),
    back: (p) => at(200, 236, 0.85, M.road(p)),
    left: m(N.train, { x: 70, s: 0.45 })
  }),
  eta: (p) => scene(p, {
    hero: m(N.plate, { x: 212, s: 1.1 }),
    right: m(N.door, { x: 334, s: 0.5 }),
    left: m(M.person, { x: 84, s: 0.58 })
  }),
  sae: (p) => scene(p, {
    hero: m(N.chessKing, { x: 208, s: 1.1 }),
    left: m(M.person, { x: 92, s: 0.7, pose: 'point' }),
    deco: sparkle(312, 84, 0.55)
  }),
  halaka: (p) => scene(p, {
    hero: m(N.rope, { x: 200, s: 1.1 }),
    back: (p) => hillBack(p, 256, 1),
    deco: sparkle(70, 56, 1, '#ffe08a') + sparkle(146, 34, 0.65, '#ffe08a') +
      sparkle(282, 48, 1.1, '#ffe08a') + sparkle(344, 92, 0.55, '#ffe08a') +
      sparkle(296, 208, 0.6, '#ffe08a')
  }),
  enzele: (p) => scene(p, {
    hero: m(N.well, { x: 216, s: 1.05 }),
    left: m(M.person, { x: 92, s: 0.75, pose: 'point' }),
    deco: at(112, 104, 0.85, M.cloudRain(p))
  }),
  kezzabe: (p) => scene(p, {
    hero: m(N.mirror, { x: 200, s: 0.95 }),
    left: m(N.question, { x: 72, s: 0.45 }),
    right: m(M.person, { x: 326, s: 0.58, pose: 'point' })
  }),
  dea: (p) => scene(p, {
    hero: m(N.hands, { x: 200, s: 1.2 }),
    deco: at(200, 84, 0.5, M.heart(p, p.s)) + sparkle(296, 116, 0.55)
  }),
  etteka: (p) => scene(p, {
    hero: m(M.shield, { x: 200, s: 1.1 }),
    left: m(M.gift, { x: 94, s: 0.55 }),
    right: m(M.lock, { x: 310, s: 0.5 })
  }),
  heda: (p) => scene(p, {
    hero: m(signpost, { x: 206, s: 1.05 }),
    left: m(M.child, { x: 90, s: 0.55, pose: 'point' }),
    front: (p) => at(190, 246, 1, N.footprints(p))
  }),
  erade: (p) => scene(p, {
    hero: m(fruit, { x: 254, s: 0.95 }),
    left: m(M.child, { x: 118, s: 0.62, pose: 'raise' }),
    deco: at(116, 98, 0.42, M.heart(p, p.sd))
  }),
  ettebea: (p) => scene(p, {
    hero: m(M.flag, { x: 236, s: 1.0 }),
    left: m(M.person, { x: 116, s: 0.75, pose: 'reach' }),
    front: (p) => at(196, 248, 1, N.footprints(p))
  }),
  ersele: (p) => scene(p, {
    hero: m(M.envelope, { x: 234, s: 1.05 }),
    left: m(N.hands, { x: 114, s: 0.62 }),
    deco: path('M252 96 Q266 78 288 84', 'none',
      ` stroke="${p.pd}" stroke-width="3" stroke-dasharray="6 7" stroke-linecap="round"`)
  }),
  ehaze: (p) => scene({ ...p }, {
    hero: m(M.box, { x: 238, s: 0.95 }),
    left: m(M.person, { x: 112, s: 0.72, pose: 'hold' }),
    deco: at(312, 72, 0.6, M.moon(p)),
    bg: { sunX: 68, sunY: 58, sunR: 96 }
  }),
  ettehaze: (p) => scene(p, {
    hero: m(M.person, { x: 200, s: 1.05, shirt: p.pd }),
    right: m(M.key, { x: 316, s: 0.45 }),
    deco: at(190, 66, 0.5, M.shield(p))
  }),
  abede: (p) => scene(p, {
    hero: m(M.person, { x: 200, s: 1.0, pose: 'hold' }),
    back: (p) => at(200, 238, 1.4, M.openBook(p)),
    deco: sparkle(80, 58, 0.7)
  }),
  zaleme: (p) => scene(p, {
    hero: m(M.child, { x: 156, s: 0.8, shirt: p.sd }),
    right: m(M.ball, { x: 296, s: 0.8 }),
    left: m(M.child, { x: 64, s: 0.55, shirt: p.pl }),
    deco: path('M118 138 L138 124 M130 156 L154 156', 'none',
      ` stroke="${p.pd}" stroke-width="3" stroke-linecap="round" opacity=".7"`)
  }),
  seele: (p) => scene(p, {
    hero: m(M.person, { x: 154, s: 0.88, pose: 'point' }),
    right: m(N.door, { x: 310, s: 0.75 }),
    deco: sparkle(96, 72, 0.8) + sparkle(256, 58, 0.55)
  }),
  vecede: (p) => scene(p, {
    hero: m(M.key, { x: 214, s: 1.15 }),
    left: m(M.person, { x: 104, s: 0.66, pose: 'reach' }),
    deco: sparkle(288, 108, 0.6) + sparkle(150, 100, 0.45)
  }),
  ehrece: (p) => scene(p, {
    hero: m(N.hive, { x: 216, s: 1.05 }),
    left: m(M.bee, { x: 96, s: 0.7 }),
    right: m(M.bee, { x: 320, s: 0.5 }),
    deco: at(48, 240, 0.6, M.plant(p))
  }),
  ekele: (p) => scene(p, {
    hero: m(M.bread, { x: 194, s: 1.05 }),
    left: m(M.child, { x: 92, s: 0.58, pose: 'hold' }),
    right: m(N.plate, { x: 320, s: 0.5 })
  }),
  leyse: (p) => scene(p, {
    hero: m(N.flower, { x: 196, s: 1.0 }),
    right: m(M.house, { x: 322, s: 0.5 }),
    deco: at(66, 62, 0.5, M.moon(p)),
    bg: { sunX: 334, sunY: 66, sunR: 96 }
  })
}

module.exports = L1
