const { place } = require('./engine.cjs')

const pad = (extra) => {
  if (extra === undefined || extra === null || extra === '' || extra === 0) return ''
  const s = String(extra)
  return s.startsWith(' ') ? s : ' ' + s
}

const r = (x, y, w, h, fill, rx = 0, extra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${pad(extra)}/>`
const c = (cx, cy, rr, fill, extra = '') =>
  `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="${fill}"${pad(extra)}/>`
const e = (cx, cy, rx, ry, fill, extra = '') =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}"${pad(extra)}/>`
const path = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${pad(extra)}/>`
const line = (x1, y1, x2, y2, stroke, w = 4, extra = '') =>
  `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round"${pad(extra)}/>`

// ---- Basic building blocks -------------------------------------------------

function person(p, o = {}) {
  const shirt = o.shirt || p.p
  const shirtD = o.shirtD || p.pd
  const skin = o.skin || p.skin
  const skinD = o.skinD || p.skinD
  const hair = o.hair || p.hair
  const pose = o.pose || 'stand'
  const arm = o.arm || shirtD
  const lw = 12
  let out = ''
  const LEGS = {
    stand: [[-10, 96, -13, 146, -15, 151], [10, 96, 13, 146, 15, 151]],
    run: [[-10, 96, -26, 134, -32, 140], [10, 96, 26, 130, 32, 136]],
    stride: [[-10, 96, -30, 140, -36, 146], [10, 96, 22, 140, 28, 146]],
    kneel: [[-10, 96, -18, 132, -22, 146], [10, 96, 20, 136, 24, 148]],
    sit: [[-10, 96, -26, 116, -34, 140], [10, 96, 24, 116, 32, 140]],
    climb: [[-10, 96, -22, 130, -26, 136], [10, 96, 20, 126, 24, 132]]
  }
  ;(LEGS[o.legs] || LEGS.stand).forEach(([x1, y1, x2, y2, cx, cy]) => {
    out += path(`M${x1} ${y1} L${x2} ${y2}`, 'none', `stroke="${p.ink}" stroke-width="15" stroke-linecap="round"`)
    out += e(cx, cy, 12, 5.5, p.ink)
  })
  // torso
  out += path('M-30 96 Q-34 56 -20 46 L20 46 Q34 56 30 96 Z', shirt)
  out += path('M6 46 L20 46 Q34 56 30 96 L12 96 Z', shirtD, ' opacity=".28"')
  out += path('M-9 46 L0 58 L9 46 Z', skinD, ' opacity=".5"')
  // neck + head
  out += r(-8, 30, 16, 18, skin, 6)
  out += c(0, 12, 22, skin)
  // hair cap
  out += path('M-22 10 Q-23 -14 0 -14 Q23 -14 22 10 Q17 -1 8 -3 Q0 -5 -8 -3 Q-17 -1 -22 10 Z', hair)
  // face
  out += c(-7.5, 13, 2.6, p.ink)
  out += c(7.5, 13, 2.6, p.ink)
  out += path('M-4 22 Q0 26 4 22', 'none', `stroke="${skinD}" stroke-width="2.4" stroke-linecap="round"`)
  out += c(-14, 19, 3.5, '#f0a3a3', ' opacity=".45"')
  out += c(14, 19, 3.5, '#f0a3a3', ' opacity=".45"')
  // arms
  const limb = (x1, y1, x2, y2, cx, cy, w = lw) =>
    path(`M${x1} ${y1} L${x2} ${y2}`, 'none', `stroke="${arm}" stroke-width="${w}" stroke-linecap="round"`) +
    c(cx, cy, 7.5, skin)
  const ARMS = {
    raise: [[-25, 58, -54, 24, -56, 20], [25, 58, 54, 24, 56, 20]],
    cheer: [[-25, 58, -48, 12, -50, 6], [25, 58, 48, 12, 50, 6]],
    reach: [[-25, 60, -42, 92, -44, 96], [25, 58, 60, 48, 63, 47]],
    point: [[-25, 60, -42, 92, -44, 96], [25, 56, 56, 14, 59, 9]],
    pointUp: [[-25, 60, -42, 92, -44, 96], [25, 54, 42, -14, 45, -20]],
    hold: [[-25, 60, -20, 96, -19, 100], [25, 60, 20, 96, 19, 100]],
    fold: [[-25, 60, 4, 74, 6, 75], [25, 60, -4, 74, -6, 75]],
    carry: [[-25, 58, -40, 34, -42, 28], [25, 58, 40, 34, 42, 28]],
    push: [[-25, 58, -46, 52, -50, 50], [25, 58, 46, 52, 50, 50]],
    pull: [[-25, 60, -34, 40, -36, 34], [25, 60, 34, 40, 36, 34]],
    pray: [[-25, 62, -8, 74, -4, 78], [25, 62, 8, 74, 4, 78]],
    read: [[-25, 62, -16, 84, -12, 88], [25, 62, 16, 84, 12, 88]],
    wave: [[-25, 62, -30, 96, -31, 100], [25, 50, 52, 18, 55, 12]],
    think: [[-25, 62, -30, 96, -31, 100], [25, 60, 10, 32, 8, 26]],
    fight: [[-25, 58, -44, 34, -46, 28], [25, 54, 44, 10, 46, 4]],
    catch: [[-25, 56, -44, 26, -46, 20], [25, 56, 44, 26, 46, 20]],
    cover: [[-25, 58, -14, 8, -12, 0], [25, 58, 14, 8, 12, 0]],
    down: [[-25, 60, -34, 100, -36, 104], [25, 60, 34, 100, 36, 104]],
    tip: [[-25, 60, -42, 92, -44, 96], [25, 58, 52, 42, 56, 40]]
  }
  ;(ARMS[pose] || [[-25, 60, -30, 96, -31, 100], [25, 60, 30, 96, 31, 100]]).forEach(
    (a) => (out += limb(...a))
  )
  return `<g transform="translate(0 -157)">${out}</g>`
}

person.footAnchor = true

function child(p, o = {}) {
  const g = person(p, { shirt: o.shirt || p.s, ...o })
  return `<g transform="scale(0.72)">${g}</g>`
}
child.footAnchor = true

// ---- Nature ---------------------------------------------------------------

const sun = (p) =>
  c(0, 0, 30, p.sun) +
  Array.from({ length: 8 }, (_, i) => {
    const a = (i * Math.PI) / 4
    return line(Math.cos(a) * 40, Math.sin(a) * 40, Math.cos(a) * 54, Math.sin(a) * 54, p.sun, 6)
  }).join('')

const moon = (p) =>
  path('M14 -30 A32 32 0 1 0 14 30 A26 26 0 1 1 14 -30 Z', '#ffe9a8')

const cloud = (p) =>
  c(-26, 4, 18, p.cream) + c(0, -8, 24, p.cream) + c(28, 4, 18, p.cream) + r(-44, 4, 88, 18, p.cream, 9)

const tree = (p, o = {}) =>
  r(-7, -30, 14, 46, '#a9744a', 5) +
  c(0, -54, 34, o.leaf || p.pd) +
  c(-22, -40, 22, o.leaf2 || p.p) +
  c(22, -40, 22, o.leaf2 || p.p)

const bush = (p) => c(-18, 6, 18, p.pd) + c(16, 8, 16, p.p) + c(0, -8, 20, p.pd)

const hill = (p, w = 200) =>
  path(`M${-w / 2} 40 Q0 -50 ${w / 2} 40 Z`, p.pd, ' opacity=".55"')

const mountain = (p) =>
  path('M-150 40 L-60 -50 L-10 10 L40 -30 L150 40 Z', p.pd) +
  path('M-60 -50 L-42 -30 L-60 -22 L-78 -30 Z', p.cream) +
  path('M40 -30 L56 -12 L40 -4 L24 -12 Z', p.cream)

const plant = (p) =>
  path('M0 0 Q0 -34 -16 -52 Q2 -40 0 0 Z', p.pd) +
  path('M0 0 Q-2 -30 14 -46 Q8 -26 0 0 Z', p.p) +
  path('M-20 0 h40 l-6 18 h-28 Z', '#d98c5f', 4)

const star = (cx, cy, s, fill) =>
  `<path transform="translate(${cx} ${cy}) scale(${s})" d="M0 -10 L2.9 -3.1 L10 -2.5 L4.7 2 L6.2 9 L0 5.4 L-6.2 9 L-4.7 2 L-10 -2.5 L-2.9 -3.1 Z" fill="${fill}"/>`

// ---- Objects --------------------------------------------------------------

const book = (p, o = {}) =>
  path('M-34 -14 L0 -22 L0 22 L-34 30 Z', o.c1 || p.p) +
  path('M34 -14 L0 -22 L0 22 L34 30 Z', o.c2 || p.pd) +
  r(-2, -22, 4, 44, o.spine || p.pd, 1) +
  path('M-26 -8 L-8 -12 M-26 -2 L-8 -6 M-26 4 L-8 0 M8 -12 L26 -8 M8 -6 L26 -2 M8 2 L26 6', 'none',
    ` stroke="${p.cream}" stroke-width="2.4" stroke-linecap="round" opacity=".85"`)

const openBook = (p) =>
  path('M0 -8 L-40 -16 L-40 12 L0 20 Z', p.cream, ` stroke="${p.pd}" stroke-width="3"`) +
  path('M0 -8 L40 -16 L40 12 L0 20 Z', p.cream, ` stroke="${p.pd}" stroke-width="3"`) +
  path('M-34 -6 L-8 -12 M-34 0 L-8 -6 M-34 6 L-8 0', 'none', ` stroke="${p.pl}" stroke-width="2.4" stroke-linecap="round"`) +
  path('M8 -12 L34 -6 M8 -6 L34 0 M8 0 L34 6', 'none', ` stroke="${p.pl}" stroke-width="2.4" stroke-linecap="round"`)

const key = (p) =>
  c(-18, 0, 16, 'none', ` stroke="#e0b25e" stroke-width="9"`) +
  r(-2, -4, 46, 8, '#e0b25e', 3) +
  r(34, 2, 7, 12, '#e0b25e', 2) + r(22, 2, 7, 9, '#e0b25e', 2)

const lock = (p) =>
  r(-22, -6, 44, 38, '#e0b25e', 8) +
  path('M-12 -6 L-12 -18 A12 12 0 0 1 12 -18 L12 -6', 'none', ` stroke="#c39a45" stroke-width="7"`) +
  c(0, 10, 5, p.ink) + r(-2, 12, 4, 10, p.ink, 1)

const shield = (p) =>
  path('M0 -34 L30 -22 L30 8 Q30 30 0 40 Q-30 30 -30 8 L-30 -22 Z', p.s) +
  path('M0 -34 L30 -22 L30 8 Q30 30 0 40 Z', p.sd, ' opacity=".5"') +
  path('M-11 0 L-3 9 L12 -8', 'none', ` stroke="${p.cream}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"`)

const heart = (p, fill, s = 1) =>
  `<g transform="scale(${s})">${path('M0 26 C-30 4 -34 -18 -18 -28 C-8 -34 0 -26 0 -18 C0 -26 8 -34 18 -28 C34 -18 30 4 0 26 Z', fill || p.s)}</g>`

const lamp = (p) =>
  r(-6, -40, 12, 8, '#c39a45', 2) + // cap
  path('M-26 32 L26 32 L16 -8 L-16 -8 Z', '#ffe08a') +
  path('M-26 32 L26 32 L16 -8 L-16 -8 Z', 'none', ` stroke="#e0b25e" stroke-width="3"`) +
  r(-16, -18, 32, 10, '#e0b25e', 3) +
  c(0, 8, 7, '#fff4c2') +
  c(0, 8, 26, '#ffe08a', ' opacity=".45"')

const pen = (p) =>
  `<g transform="rotate(-32)">` +
  r(-7, -34, 14, 50, '#4c7dd1', 3) +
  path('M-7 16 L7 16 L0 34 Z', '#e0b25e') +
  r(-7, -34, 14, 10, '#2f5aa8', 3) +
  `</g>`

const scroll = (p) =>
  path('M-32 -22 Q-40 -22 -40 -12 L40 -12 Q32 -12 32 -22 L32 18 Q32 26 40 24 Q40 34 32 34 L-32 34 Q-40 34 -40 24 Z', p.cream,
    ` stroke="${p.pd}" stroke-width="2.5"`) +
  path('M-24 -2 L20 -2 M-24 8 L20 8 M-24 18 L6 18', 'none', ` stroke="${p.pl}" stroke-width="3" stroke-linecap="round"`)

const cup = (p) =>
  path('M-22 -14 L22 -14 L16 26 L-16 26 Z', p.cream, ` stroke="${p.pd}" stroke-width="3"`) +
  path('M22 -6 Q38 -6 38 8 Q38 22 18 20', 'none', ` stroke="${p.pd}" stroke-width="3"`) +
  path('M-12 -26 Q-8 -34 -12 -42 M2 -26 Q6 -34 2 -42', 'none', ` stroke="${p.pl}" stroke-width="3" stroke-linecap="round"`)

const lantern = (p) =>
  r(-4, -46, 8, 10, '#8a8f99', 2) +
  path('M-20 -36 L20 -36 L14 30 L-14 30 Z', '#ffe08a', ` stroke="#e0b25e" stroke-width="3"`) +
  r(-22, -40, 44, 7, '#c39a45', 3) + r(-18, 26, 36, 8, '#c39a45', 3) +
  c(0, -2, 9, '#fff6c9')

const gift = (p) =>
  r(-28, -6, 56, 40, p.s, 4) + r(-28, -18, 56, 14, p.sd, 4) +
  r(-5, -18, 10, 52, '#ffe08a') +
  path('M-5 -18 Q-26 -34 -34 -22 Q-30 -10 -5 -18 Z', '#ffe08a') +
  path('M5 -18 Q26 -34 34 -22 Q30 -10 5 -18 Z', '#ffe08a')

const ball = (p) => c(0, 0, 22, p.s) + path('M-22 0 Q0 -14 22 0 Q0 14 -22 0 Z', p.cream, ' opacity=".7"')

const flag = (p) =>
  r(-3, -46, 6, 76, '#a9744a', 3) +
  path('M3 -46 L46 -34 L3 -20 Z', p.s)

const clock = (p) =>
  c(0, 0, 34, p.cream, ` stroke="${p.pd}" stroke-width="6"`) +
  line(0, 0, 0, -22, p.ink, 4) + line(0, 0, 14, 4, p.ink, 4) + c(0, 0, 4, p.pd)

const house = (p, o = {}) =>
  r(-42, -6, 84, 60, o.wall || p.cream, 6) +
  path('M-52 -4 L0 -52 L52 -4 Z', o.roof || p.pd) +
  r(-12, 18, 24, 36, o.door || p.p, 3) +
  r(-32, 6, 16, 16, o.win || p.pl, 3) + r(16, 6, 16, 16, o.win || p.pl, 3) +
  (o.chimney ? r(24, -44, 12, 20, o.roof || p.pd, 2) : '')

const road = (p) =>
  path('M-60 40 L-18 -40 L18 -40 L60 40 Z', '#b9bec7') +
  path('M-60 40 L-18 -40 L18 -40 L60 40 Z', 'none', ` stroke="${p.cream}" stroke-width="0"`) +
  path('M-6 40 L-2 22 M0 16 L2 6 M4 0 L6 -10 M8 -16 L10 -26 M12 -32 L14 -40', 'none',
    ` stroke="${p.cream}" stroke-width="4" stroke-linecap="round"`)

const scales = (p) =>
  r(-3, -48, 6, 66, '#8a8f99', 3) +
  r(-30, -48, 60, 6, '#8a8f99', 3) +
  line(-30, -42, -16, 6, '#8a8f99', 2) + line(-16, 6, -2, -42, '#8a8f99', 2) +
  line(30, -42, 16, 6, '#8a8f99', 2) + line(16, 6, 2, -42, '#8a8f99', 2) +
  path('M-34 6 A18 14 0 0 0 2 6 Z', p.s) +
  path('M-2 6 A18 14 0 0 0 34 6 Z', p.sd) +
  r(-22, 18, 44, 6, '#8a8f99', 3)

const giftBox = gift

const diamond = (p) =>
  path('M0 -28 L22 -8 L0 30 L-22 -8 Z', p.s) +
  path('M0 -28 L22 -8 L0 -8 Z', p.sd, ' opacity=".5"') +
  path('M-22 -8 L22 -8 M0 -28 L0 -8', 'none', ` stroke="${p.cream}" stroke-width="2" opacity=".7"`)

const sword = (p) =>
  path('M0 -46 L8 -26 L8 20 L-8 20 L-8 -26 Z', '#cfd6e0') +
  path('M0 -46 L8 -26 L8 6 L0 6 Z', '#eef2f7') +
  r(-22, 20, 44, 8, '#e0b25e', 3) + r(-5, 28, 10, 20, '#8a5b3d', 3) + c(0, 52, 7, '#e0b25e')

const cupWinner = (p) =>
  path('M-26 -18 L26 -18 L18 14 L-18 14 Z', '#ffe08a') +
  path('M-20 -18 Q-30 -6 -18 2 M20 -18 Q30 -6 18 2', 'none', ` stroke="#e0b25e" stroke-width="4"`) +
  r(-4, 14, 8, 14, '#e0b25e') + r(-16, 28, 32, 7, '#e0b25e', 3) +
  path('M-12 -8 L-4 2 L14 -12', 'none', ` stroke="#d98a2b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"`)

const bee = (p) =>
  e(0, 0, 22, 15, '#f5c542') +
  path('M-8 -14 L-8 14 M2 -15 L2 15 M12 -11 L12 11', 'none', ` stroke="${p.ink}" stroke-width="4"`) +
  e(-4, -12, 12, 8, p.cream, ' opacity=".85"') + e(6, -12, 10, 7, p.cream, ' opacity=".85"') +
  c(-22, -2, 3.5, p.ink)

const bread = (p) =>
  path('M-34 0 Q-34 -28 0 -28 Q34 -28 34 0 Q34 22 0 22 Q-34 22 -34 0 Z', '#d9a05b') +
  path('M-14 -18 L-6 -2 M0 -18 L8 -2 M14 -18 L22 -2', 'none', ` stroke="#b87b3c" stroke-width="4" stroke-linecap="round"`)

const cupOfTea = cup

const envelope = (p) =>
  r(-30, -20, 60, 40, p.cream, 4, ` stroke="${p.pd}" stroke-width="3"`) +
  path('M-30 -18 L0 6 L30 -18', 'none', ` stroke="${p.pd}" stroke-width="3"`) +
  c(0, 6, 14, p.s, ' opacity=".9"')

const phone = (p) =>
  r(-16, -30, 32, 60, p.ink, 7) + r(-12, -24, 24, 44, p.pl, 4) + c(0, 24, 3, p.pl)

const stand = (p) => e(0, 34, 40, 9, p.pd, ' opacity=".55"')

const pot = (p) =>
  path('M-24 -6 L24 -6 L18 24 L-18 24 Z', '#c97b4a') +
  r(-28, -14, 56, 10, '#b06a3d', 3) +
  path('M0 -14 Q-6 -30 -18 -36 M0 -14 Q6 -30 18 -36 M0 -14 L0 -34', 'none',
    ` stroke="${p.pd}" stroke-width="4" stroke-linecap="round"`)

const box = (p) => r(-28, -14, 56, 44, '#c79a6d', 4) + r(-28, -14, 56, 10, '#b0855b', 4) + r(-3, -14, 6, 44, '#9a7048')

const coin = (p) => c(0, 0, 20, '#f5c542', ` stroke="#d9a333" stroke-width="4"`) + c(0, 0, 11, '#fae08a')

const cloudRain = (p) =>
  cloud(p) +
  path('M-24 26 L-30 44 M0 26 L-6 44 M24 26 L18 44', 'none', ` stroke="${p.pd}" stroke-width="5" stroke-linecap="round"`)

const shooting = (p) =>
  c(0, 0, 26, '#ffe9a8') + path('M-26 18 L-58 46 M-34 26 L-70 40 M-20 30 L-46 54', 'none',
    ` stroke="#ffe9a8" stroke-width="5" stroke-linecap="round" opacity=".7"`)

const chain = (p) =>
  [-24, 0, 24].map((x) => c(x, 0, 14, 'none', ` stroke="#9aa3ae" stroke-width="6"`)).join('') +
  c(0, 0, 14, 'none', ` stroke="#6f7883" stroke-width="3"`)

const cage = (p) =>
  r(-32, -30, 64, 66, 'none', 10, ` stroke="#9aa3ae" stroke-width="6"`) +
  path('M-16 -30 L-16 36 M0 -30 L0 36 M16 -30 L16 36 M-32 0 L32 0', 'none', ` stroke="#9aa3ae" stroke-width="4"`) +
  r(-36, -38, 72, 10, '#8a8f99', 5)

// ---- Export ---------------------------------------------------------------

const M = {
  person, child, sun, moon, cloud, cloudRain, tree, bush, hill, mountain, plant, star,
  book, openBook, key, lock, shield, heart, lamp, pen, scroll, cup, lantern, gift, giftBox,
  ball, flag, clock, house, road, scales, diamond, sword, cupWinner, bee, bread, envelope,
  phone, stand, pot, box, coin, shooting, chain, cage
}

// Visual height of each motif above its baseline (local units)
const HGT = {"person":171,"child":123,"tree":88,"bush":30,"hill":40,"mountain":90,"plant":72,"house":106,"door":96,"book":44,"openBook":32,"plate":44,"desk":56,"table":56,"box":44,"gift":52,"bread":50,"cup":52,"scales":84,"clock":68,"lamp":76,"lantern":84,"shield":80,"key":44,"lock":50,"bee":34,"mirror":100,"kite":90,"hands":74,"shroud":100,"well":106,"train":92,"chessKing":106,"hive":92,"flower":100,"castle":152,"glove":78,"eye":90,"ball":44,"coin":40,"phone":60,"pen":70,"flag":76,"star":24,"sun":84,"moon":60,"cloud":50,"cloudRain":84,"envelope":42,"scroll":60,"diamond":58,"sword":106,"cupWinner":76,"pot":60,"chain":28,"cage":76,"cross":80,"question":70,"footprints":28}
for (const [k, v] of Object.entries(M)) { if (HGT[k] !== undefined) M[k].h = HGT[k] }

module.exports = M
module.exports.r = r
module.exports.c = c
module.exports.e = e
module.exports.path = path
module.exports.line = line
