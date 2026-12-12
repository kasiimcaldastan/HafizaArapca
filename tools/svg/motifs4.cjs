const M = require('./motifs.cjs')
const { r, c, e, path, line } = M

const wood = '#b07d4e'
const woodD = '#8a5f3a'
const steel = '#b9c2cc'
const steelD = '#8d99a6'
const gold = '#e7b25a'

// --- people things ---------------------------------------------------------
const sword = (p) =>
  path('M0 -54 L9 -34 L9 18 L-9 18 L-9 -34 Z', steel) +
  path('M0 -54 L9 -34 L9 6 L0 6 Z', '#eef2f7') +
  r(-24, 18, 48, 9, gold, 3) + r(-6, 27, 12, 20, woodD, 3) + c(0, 52, 8, gold)

const staff = (p) =>
  path('M-4 44 L-2 -44 Q0 -56 2 -44 L4 44 Z', wood) +
  c(0, -46, 11, 'none', `stroke="${p.s}" stroke-width="6"`) + c(0, -46, 4, p.s)

const scroll = (p) =>
  path('M-34 -24 Q-42 -24 -42 -14 L42 -14 Q34 -14 34 -24 L34 20 Q34 28 42 26 Q42 36 34 36 L-34 36 Q-42 36 -42 26 Z',
    p.cream, ` stroke="${p.pd}" stroke-width="2.5"`) +
  path('M-26 -2 L22 -2 M-26 8 L22 8 M-26 18 L8 18', 'none', `stroke="${p.pl}" stroke-width="3.5" stroke-linecap="round"`)

const pen = (p) =>
  `<g transform="rotate(-30)">` +
  path('M-8 -34 L8 -34 L8 12 L0 30 L-8 12 Z', '#4c7dd1') +
  path('M-8 -34 L8 -34 L8 -22 L-8 -22 Z', '#2f5aa8') +
  path('M0 30 L4 16 L-4 16 Z', gold) + `</g>`

const brush = (p) =>
  `<g transform="rotate(28)">` +
  r(-7, -36, 14, 44, wood, 3) + r(-8, 4, 16, 12, gold, 3) +
  path('M-8 16 L8 16 L4 36 Q0 44 -4 36 Z', p.sd) + `</g>`

const key = (p) =>
  c(-20, 0, 17, 'none', ` stroke="${gold}" stroke-width="9"`) +
  r(-3, -4, 48, 8, gold, 3) + r(34, 2, 8, 12, gold, 2) + r(21, 2, 8, 10, gold, 2)

const lock = (p) =>
  r(-24, -8, 48, 40, gold, 9) +
  path('M-13 -8 L-13 -22 A13 13 0 0 1 13 -22 L13 -8', 'none', ` stroke="#c39a45" stroke-width="8"`) +
  c(0, 8, 6, p.ink) + r(-2.5, 11, 5, 11, p.ink, 1)

const shield = (p) =>
  path('M0 -38 L33 -24 L33 8 Q33 32 0 44 Q-33 32 -33 8 L-33 -24 Z', p.s) +
  path('M0 -38 L33 -24 L33 8 Q33 32 0 44 Z', p.sd, ' opacity=".45"') +
  path('M-12 0 L-4 10 L13 -9', 'none', `stroke="${p.cream}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"`)

const ring = (p) =>
  c(0, 8, 24, 'none', ` stroke="${gold}" stroke-width="8"`) +
  path('M0 -16 L10 -28 L0 -40 L-10 -28 Z', p.s) +
  path('M0 -16 L0 -40', 'none', ` stroke="${p.cream}" stroke-width="1.5" opacity=".8"`)

const crown = (p) =>
  path('M-40 20 L-40 -14 L-22 2 L0 -26 L22 2 L40 -14 L40 20 Z', gold) +
  r(-40, 20, 80, 10, '#c99a3d', 3) +
  c(0, -22, 5, p.s) + c(-24, 0, 4, p.sd) + c(24, 0, 4, p.sd)

const anklet = (p) =>
  c(0, 0, 30, 'none', ` stroke="${steelD}" stroke-width="7" stroke-dasharray="9 6"`) +
  path('M-30 0 L-44 -8 M30 0 L44 8', 'none', ` stroke="${steelD}" stroke-width="5"`) +
  c(-46, -10, 7, 'none', ` stroke="${steelD}" stroke-width="4"`)

const chains = (p) =>
  [-30, -10, 10, 30].map((x) => c(x, x % 20 ? 6 : -6, 13, 'none', ` stroke="${steelD}" stroke-width="6"`)).join('') +
  r(-46, 12, 92, 10, steelD, 4)

const gavel = (p) =>
  `<g transform="rotate(-24)">` + r(-30, -26, 60, 26, wood, 5) + r(-30, -26, 60, 8, woodD, 3) +
  r(-5, 0, 10, 54, woodD, 3) + `</g>` + r(-34, 34, 68, 8, woodD, 3)

const scaleB = (p) => require('./motifs3.cjs').scale(p)

const paper = (p) =>
  r(-30, -40, 60, 80, p.cream, 3, ` stroke="${p.pl}" stroke-width="2.5"`) +
  path('M-20 -26 L20 -26 M-20 -14 L20 -14 M-20 -2 L10 -2 M-20 10 L20 10 M-20 22 L4 22', 'none',
    `stroke="${p.pl}" stroke-width="3.5" stroke-linecap="round"`)

const stamp = (p) =>
  r(-7, 6, 14, 34, woodD, 3) + r(-26, -20, 52, 28, wood, 5) +
  path('M-26 -20 L26 -20 L18 -40 L-18 -40 Z', woodD) + c(0, -6, 8, gold)

const ticket = (p) =>
  r(-46, -24, 92, 48, p.cream, 6, ` stroke="${p.pl}" stroke-width="2.5"`) +
  c(-46, 0, 8, p.bg) + c(46, 0, 8, p.bg) +
  path('M0 -22 L0 22', 'none', `stroke="${p.pl}" stroke-width="3" stroke-dasharray="6 5"`) +
  path('M-36 -8 L-14 -8 M-36 2 L-20 2 M14 -8 L36 -8 M14 2 L28 2', 'none', `stroke="${p.pl}" stroke-width="3"`)

const envelope = (p) =>
  r(-34, -22, 68, 44, p.cream, 4, ` stroke="${p.pd}" stroke-width="3"`) +
  path('M-34 -20 L0 8 L34 -20', 'none', ` stroke="${p.pd}" stroke-width="3"`) +
  c(0, 8, 13, p.s)

const bookStack = (p) =>
  r(-38, 14, 76, 16, p.s, 3) + r(-34, -4, 68, 16, p.p, 3) + r(-30, -22, 60, 16, p.sd, 3) +
  path('M-38 14 L38 14 M-34 -4 L34 -4 M-30 -22 L30 -22', 'none', ` stroke="${p.pd}" stroke-width="3"`)

const megaphone = (p) =>
  path('M-36 6 L14 -20 L14 26 L-36 6 Z', p.s) +
  path('M14 -20 L36 -32 L36 38 L14 26 Z', p.sd) +
  r(-40, -2, 10, 18, p.sd, 3) +
  path('M36 -34 Q52 -24 52 2 Q52 26 36 38', 'none', ` stroke="${p.pd}" stroke-width="4" opacity=".8"`)

const mailbox = (p) =>
  r(-24, -20, 48, 44, p.s, 10) + path('M-24 -20 Q0 -38 24 -20', 'none', ` stroke="${p.sd}" stroke-width="6"`) +
  r(-4, 24, 8, 24, woodD, 3) + r(12, -14, 6, 14, '#d9694f', 2)

const chess = (p) =>
  r(-16, -34, 32, 16, p.cream, 8) +
  path('M-14 -18 Q-20 8 -16 34 L16 34 Q20 8 14 -18 Z', p.cream) +
  r(-22, 32, 44, 10, p.cream, 3) + c(0, -30, 4, p.s)

const trophy = (p) =>
  path('M-24 -22 L24 -22 L18 12 L-18 12 Z', gold) +
  path('M-18 -22 Q-32 -8 -18 4 M18 -22 Q32 -8 18 4', 'none', ` stroke="#c99a3d" stroke-width="4"`) +
  r(-4, 12, 8, 16, '#c99a3d') + r(-18, 28, 36, 8, '#c99a3d', 3) +
  path('M-10 -10 L-3 2 L13 -14', 'none', ` stroke="#d98a2b" stroke-width="5" stroke-linecap="round"`)

const hat = (p) =>
  path('M-40 16 Q-40 -8 0 -8 Q40 -8 40 16 Z', p.ink) +
  e(0, 16, 40, 8, p.ink) + r(-26, -2, 52, 8, p.s) +
  path('M-26 -4 Q0 -18 26 -4', 'none', ` stroke="${p.s}" stroke-width="7"`)

const shoe = (p) =>
  path('M-40 18 L-40 -4 Q-20 -8 -8 -18 Q4 -26 14 -12 L34 6 Q42 10 42 18 Z', p.sd) +
  r(-42, 18, 86, 9, p.ink, 3) +
  path('M-8 -14 Q-2 -4 4 8', 'none', ` stroke="${p.cream}" stroke-width="3"`)

const glasses = (p) =>
  c(-18, 0, 14, 'none', ` stroke="${p.ink}" stroke-width="4"`) +
  c(18, 0, 14, 'none', ` stroke="${p.ink}" stroke-width="4"`) +
  path('M-4 0 L4 0 M-32 -2 L-44 -6 M32 -2 L44 -6', 'none', ` stroke="${p.ink}" stroke-width="4"`)

const drumstick = (p) =>
  path('M-36 -26 L5 6', 'none', ` stroke="${wood}" stroke-width="7" stroke-linecap="round"`) +
  c(9, 10, 10, p.cream) + path('M-40 -32 L-30 -28', 'none', ` stroke="${wood}" stroke-width="6"`)

const needle = (p) =>
  `<g transform="rotate(-18)">` + r(-2, -44, 4, 72, steel) + path('M-2 -44 L0 -56 L2 -44 Z', steel) +
  c(0, 30, 3, 'none', ` stroke="${steelD}" stroke-width="2"`) + `</g>` +
  path('M6 26 Q40 38 30 62 Q22 80 0 72', 'none', ` stroke="${p.sd}" stroke-width="3"`)

const tube = (p) =>
  r(-14, -30, 28, 60, p.cream, 6, ` stroke="${p.pl}" stroke-width="3"`) +
  r(-9, 26, 18, 8, p.pl, 3) + r(-9, -38, 18, 8, p.pl, 3) +
  path('M-8 -16 L8 -16 M-8 -6 L8 -6', 'none', ` stroke="${p.s}" stroke-width="4"`)

const pill = (p) =>
  `<g transform="rotate(-32)">` + path('M-28 0 A14 14 0 0 1 0 -14 L0 14 A14 14 0 0 1 -28 0 Z', p.cream) +
  path('M0 -14 L28 -14 A14 14 0 0 1 28 14 L0 14 Z', p.sd) + `</g>`

const syringe = (p) =>
  `<g transform="rotate(-40)">` + r(-4, -40, 8, 54, p.cream, 3, ` stroke="${p.pl}" stroke-width="2"`) +
  r(-9, 4, 18, 10, p.pl, 3) + path('M0 14 L0 34', 'none', ` stroke="${steelD}" stroke-width="4"`) +
  r(-12, -40, 24, 6, p.pl, 3) + `</g>`

const thermometer = (p) =>
  r(-6, -50, 12, 78, p.cream, 6, ` stroke="${p.pl}" stroke-width="2.5"`) +
  c(0, 32, 13, '#d9694f') + r(-4, -12, 8, 44, '#d9694f', 4) +
  path('M6 -30 L10 -30 M6 -18 L10 -18 M6 -6 L10 -6', 'none', ` stroke="${p.pl}" stroke-width="3"`)

const money = (p) =>
  r(-36, -22, 72, 44, '#9ec97a', 4) + c(0, 0, 15, 'none', ` stroke="#5f8a45" stroke-width="3"`) +
  c(0, 0, 5, '#5f8a45') +
  path('M-32 -18 L-32 -10 M32 -18 L32 -10', 'none', ` stroke="#5f8a45" stroke-width="3"`)

const coins = (p) =>
  e(-20, 14, 20, 9, gold) + e(-20, 6, 20, 9, '#f0cd80') +
  e(14, 18, 18, 8, gold) + e(14, 10, 18, 8, '#f0cd80') +
  c(22, -10, 15, gold, ` stroke="#c99a3d" stroke-width="3"`) + c(22, -10, 8, '#fae08a')

const wallet = (p) =>
  r(-34, -18, 68, 40, '#9a6b46', 7) + r(-34, -18, 68, 14, '#7d5233', 5) +
  r(10, -2, 24, 16, '#b8895f', 4) + c(26, 6, 4, gold)

const suitcase = (p) =>
  r(-32, -10, 64, 44, p.s, 6) + r(-32, -10, 64, 10, p.sd, 4) +
  path('M-12 -10 L-12 -22 Q0 -28 12 -22 L12 -10', 'none', ` stroke="${p.sd}" stroke-width="5"`) +
  r(-6, 8, 12, 10, gold, 3)

const ticketB = ticket

const plant = (p) =>
  path('M0 0 Q0 -34 -16 -52 Q2 -40 0 0 Z', p.pd) +
  path('M0 0 Q-2 -30 14 -46 Q8 -26 0 0 Z', p.p) +
  path('M-22 0 h44 l-7 20 h-30 Z', '#d98c5f', 4)

const watering = (p) =>
  path('M-30 -20 L-30 14 Q-30 26 -18 26 L18 26 Q30 26 30 14 L30 -20 Z', p.s) +
  r(-22, -28, 44, 12, p.sd, 4) +
  path('M30 -6 Q52 -10 56 -34', 'none', ` stroke="${p.sd}" stroke-width="7" stroke-linecap="round"`) +
  path('M56 -34 L56 -18 M56 -34 L64 -30', 'none', ` stroke="#8fc7e8" stroke-width="4" stroke-linecap="round"`) +
  path('M44 8 Q44 16 50 20 Q56 16 56 8 Z', '#8fc7e8')

const spade = (p) =>
  r(-3, -48, 6, 56, wood, 3) + r(-14, -56, 28, 8, woodD, 4) +
  path('M-16 8 Q0 4 16 8 L12 34 Q0 44 -12 34 Z', steel)

const rake = (p) =>
  r(-3, -44, 6, 62, wood, 3) + r(-26, 18, 52, 7, steelD, 3) +
  [-22, -11, 0, 11, 22].map((x) => path(`M${x} 25 L${x} 42`, 'none', ` stroke="${steelD}" stroke-width="3.5"`)).join('')

const ladderB = (p) => require('./motifs3.cjs').ladder(p)

const hammer = (p) =>
  `<g transform="rotate(-22)">` + r(-5, -6, 10, 52, wood, 3) +
  r(-26, -30, 52, 22, steelD, 5) + `</g>`

const axe = (p) =>
  `<g transform="rotate(-14)">` + r(-4, -34, 8, 78, wood, 3) +
  path('M4 -34 Q34 -30 34 -6 Q34 12 4 10 Z', steel) + `</g>`

const anchorB = (p) => require('./motifs3.cjs').anchor(p)

const telescope = (p) =>
  `<g transform="rotate(-24)">` + r(-40, -12, 62, 24, p.s, 6) + r(20, -8, 26, 16, p.sd, 5) +
  r(-44, -14, 10, 28, p.sd, 4) + `</g>` +
  path('M0 12 L-12 44 M0 12 L14 44', 'none', ` stroke="${woodD}" stroke-width="5" stroke-linecap="round"`)

const plough = (p) =>
  path('M-40 24 L40 24 L30 4 L-30 4 Z', wood) +
  path('M-30 4 L-46 16 M30 4 L46 16', 'none', ` stroke="${woodD}" stroke-width="6"`) +
  path('M10 24 L10 40 Q20 44 26 34', 'none', ` stroke="${steelD}" stroke-width="5"`)

const loom = (p) =>
  r(-40, -40, 80, 8, wood, 3) + r(-40, 32, 80, 8, wood, 3) +
  path('M-40 -40 L-40 40 M40 -40 L40 40', 'none', ` stroke="${wood}" stroke-width="7"`) +
  path('M-30 -30 L-30 30 M-10 -30 L-10 30 M10 -30 L10 30 M30 -30 L30 30', 'none',
    ` stroke="${p.s}" stroke-width="5"`) +
  path('M-34 0 L34 0', 'none', ` stroke="${p.sd}" stroke-width="4"`)

const kiln = (p) =>
  path('M-40 38 L-40 -8 Q0 -46 40 -8 L40 38 Z', '#c97b4a') +
  path('M-16 38 L-16 8 Q0 -6 16 8 L16 38 Z', p.ink, ' opacity=".55"') +
  r(24, -34, 8, 22, '#8a5f3a') +
  path('M28 -34 Q36 -50 28 -62 Q22 -50 30 -40', 'none', ` stroke="${p.pl}" stroke-width="5" stroke-linecap="round" opacity=".8"`)

const bench = (p) =>
  r(-46, -4, 92, 10, wood, 3) + r(-46, -26, 92, 10, wood, 3) +
  path('M-40 -26 L-40 -4 M40 -26 L40 -4', 'none', ` stroke="${woodD}" stroke-width="4"`) +
  r(-38, 6, 8, 26, woodD, 2) + r(30, 6, 8, 26, woodD, 2)

const tree = (p) =>
  r(-7, -24, 14, 50, '#a9744a', 5) +
  c(0, -52, 34, p.leaf) + c(-22, -38, 22, p.leaf) + c(22, -38, 22, p.leaf)

const treeBig = (p) =>
  r(-11, -34, 22, 62, '#a9744a', 6) +
  c(0, -62, 44, p.leaf) + c(-32, -42, 28, p.leaf) + c(32, -42, 28, p.leaf) +
  c(-16, -84, 24, p.leaf) + c(18, -82, 22, p.leaf)

const palm = (p) =>
  path('M-6 40 Q-14 -10 -2 -44 L6 -42 Q0 -8 6 40 Z', '#a9744a') +
  [[-44, -20], [-30, -44], [0, -54], [30, -44], [44, -20]]
    .map(([x, y]) => path(`M0 -44 Q${x * 0.6} ${y - 14} ${x} ${y} Q${x * 0.7} ${y + 10} 0 -40 Z`, p.leaf))
    .join('')

const bush = (p) => c(-18, 6, 18, p.pd) + c(16, 8, 16, p.p) + c(0, -8, 20, p.pd)

const flower = (p) =>
  [0, 72, 144, 216, 288].map((a) => {
    const rad = (a * Math.PI) / 180
    return c(Math.cos(rad) * 17, Math.sin(rad) * 17, 13, p.s)
  }).join('') +
  c(0, 0, 10, gold) +
  path('M0 30 L0 66 M0 46 Q18 38 26 24', 'none', ` stroke="${p.leaf}" stroke-width="5" stroke-linecap="round"`)

const cactus = (p) =>
  r(-11, -30, 22, 66, p.leaf, 11) +
  path('M-11 -8 Q-32 -8 -32 -28 L-32 -38', 'none', ` stroke="${p.leaf}" stroke-width="13" stroke-linecap="round"`) +
  path('M11 6 Q30 6 30 -12 L30 -20', 'none', ` stroke="${p.leaf}" stroke-width="11" stroke-linecap="round"`) +
  path('M-4 -20 L-4 -8 M4 0 L4 12 M-4 22 L-4 32', 'none', ` stroke="${p.sd}" stroke-width="2" opacity=".5"`)

const mountain = (p) =>
  path('M-120 40 L-50 -40 L-8 4 L34 -26 L120 40 Z', p.pd) +
  path('M-50 -40 L-34 -22 L-50 -14 L-66 -22 Z', p.cream) +
  path('M34 -26 L48 -10 L34 -2 L20 -10 Z', p.cream)

const hill = (p) => path('M-90 40 Q0 -40 90 40 Z', p.pd, ' opacity=".6"')

const wave = (p) =>
  path('M-64 10 Q-48 -6 -32 10 T0 10 T32 10 T64 10', 'none', ` stroke="${p.a}" stroke-width="7" stroke-linecap="round"`) +
  path('M-64 24 Q-48 8 -32 24 T0 24 T32 24 T64 24', 'none', ` stroke="${p.a}" stroke-width="5" stroke-linecap="round" opacity=".6"`)

const river = (p) =>
  path('M-90 30 Q-40 6 0 22 Q50 40 90 10 L90 40 L-90 40 Z', p.a, ' opacity=".55"') +
  path('M-70 20 Q-30 2 10 16 Q50 30 80 12', 'none', ` stroke="${p.cream}" stroke-width="3" opacity=".7"`)

const water = (p) =>
  path('M-56 4 Q-42 -12 -28 4 T0 4 T28 4 T56 4', 'none', ` stroke="${p.a}" stroke-width="6" stroke-linecap="round"`) +
  path('M-56 18 Q-42 2 -28 18 T0 18 T28 18 T56 18', 'none', ` stroke="${p.a}" stroke-width="4" stroke-linecap="round" opacity=".55"`)

const pool = (p) =>
  e(0, 8, 60, 24, p.a, ' opacity=".65"') +
  path('M-30 4 Q-22 -6 -14 4 T2 4 M-30 16 Q-22 6 -14 16 T2 16', 'none', ` stroke="${p.cream}" stroke-width="3" opacity=".8"`)

const rain = (p) =>
  path('M-34 24 L-42 46 M-12 24 L-20 46 M10 24 L2 46 M32 24 L24 46', 'none',
    ` stroke="${p.a}" stroke-width="5" stroke-linecap="round"`)

const cloud = (p) =>
  c(-26, 4, 18, p.cream) + c(0, -8, 24, p.cream) + c(28, 4, 18, p.cream) + r(-44, 4, 88, 18, p.cream, 9)

const cloudRain = (p) => cloud(p) + rain(p)

const moon = (p) => path('M14 -30 A32 32 0 1 0 14 30 A26 26 0 1 1 14 -30 Z', '#ffe9a8')

const sun = (p) =>
  c(0, 0, 26, p.sun) +
  Array.from({ length: 8 }, (_, i) => {
    const a = (i * Math.PI) / 4
    return line(Math.cos(a) * 36, Math.sin(a) * 36, Math.cos(a) * 50, Math.sin(a) * 50, p.sun, 5)
  }).join('')

const star = (p) =>
  path('M0 -34 L9 -10 L34 -8 L14 8 L20 34 L0 20 L-20 34 L-14 8 L-34 -8 L-9 -10 Z', '#ffe08a')

const seeds = (p) =>
  e(-20, 4, 8, 13, p.pd) + e(-4, -4, 8, 13, p.p) + e(12, 6, 8, 13, p.pd) + e(26, -2, 7, 11, p.p)

const wheat = (p) =>
  r(-3, -10, 6, 44, '#c9a04a', 2) +
  [-18, -6, 6, 18].map((y) => path(`M0 ${y} Q-14 ${y - 6} -16 ${y - 16} Q-6 ${y - 12} 0 ${y} Z`, gold)).join('') +
  [-18, -6, 6, 18].map((y) => path(`M0 ${y} Q14 ${y - 6} 16 ${y - 16} Q6 ${y - 12} 0 ${y} Z`, gold)).join('')

const apple = (p) =>
  path('M0 -8 Q-24 -22 -30 6 Q-34 32 0 34 Q34 32 30 6 Q24 -22 0 -8 Z', '#d9694f') +
  path('M0 -8 Q-6 -22 4 -34 Q2 -22 8 -12 Z', p.leaf) +
  path('M-10 2 Q-14 14 -8 24', 'none', ` stroke="${p.cream}" stroke-width="3" stroke-linecap="round" opacity=".6"`)

const bread = (p) =>
  path('M-36 0 Q-36 -30 0 -30 Q36 -30 36 0 Q36 24 0 24 Q-36 24 -36 0 Z', '#d9a05b') +
  path('M-16 -20 L-8 -2 M0 -20 L8 -2 M14 -20 L22 -2', 'none', ` stroke="#b87b3c" stroke-width="4" stroke-linecap="round"`)

const fish = (p) =>
  path('M-30 0 Q-6 -22 20 -6 Q34 2 44 -12 L44 14 Q32 0 20 6 Q-6 22 -30 0 Z', p.a) +
  c(-18, -2, 3.5, p.ink) + path('M-4 -8 Q4 0 -4 8', 'none', ` stroke="${p.ad}" stroke-width="3"`)

const bird = (p) =>
  path('M-30 4 Q-16 -18 0 0 Q16 -18 30 4 Q16 -6 0 6 Q-16 -6 -30 4 Z', p.pd) +
  c(-24, -2, 2.5, p.ink)

const butterfly = (p) =>
  path('M0 0 Q-30 -30 -40 -6 Q-38 18 -4 8 Z', p.s) +
  path('M0 0 Q30 -30 40 -6 Q38 18 4 8 Z', p.sd) +
  r(-2, -6, 4, 26, p.ink, 2)

const serpent = (p) =>
  path('M-40 20 Q-20 -10 0 10 Q20 28 40 2', 'none', ` stroke="${p.leaf}" stroke-width="10" stroke-linecap="round"`) +
  c(42, -2, 7, p.leaf) + c(45, -4, 2.2, p.ink)

const sheep = (p) =>
  c(-20, -4, 16, p.cream) + c(0, -14, 18, p.cream) + c(20, -4, 16, p.cream) +
  c(30, 12, 10, p.ink) + path('M-14 14 L-14 34 M14 14 L14 34', 'none', ` stroke="${p.ink}" stroke-width="6"`)

const horse = (p) =>
  path('M-34 18 L-34 -6 L-18 -18 L6 -18 L16 -6 L30 -10 L36 2 L18 8 L14 18 Z', p.sd) +
  path('M-34 18 L-34 42 M-18 18 L-18 42 M6 18 L6 42 M22 18 L22 42', 'none', ` stroke="${p.sd}" stroke-width="5"`) +
  path('M32 -18 L40 -30 L34 -14', 'none', ` stroke="${p.sd}" stroke-width="5"`)

const camel = (p) =>
  path('M-40 30 L-34 0 Q-30 -20 -18 -14 L-8 -24 L2 -14 Q12 -22 22 -12 L32 0 L40 30 Z', '#c9a06b') +
  path('M-34 0 Q-24 -14 -14 0 Q-4 -14 6 0 Q14 -12 22 0', 'none', ` stroke="#a87f4d" stroke-width="4"`) +
  path('M-28 30 L-28 48 M-12 30 L-12 48 M8 30 L8 48 M26 30 L26 48', 'none', ` stroke="#a87f4d" stroke-width="5"`)

const eagle = (p) =>
  path('M0 -10 Q-30 -30 -46 -10 Q-24 -8 -8 6 Q0 2 8 6 Q24 -8 46 -10 Q30 -30 0 -10 Z', p.pd) +
  c(0, 4, 5, p.ink) + path('M0 10 Q-8 22 0 30 Q8 22 0 10 Z', p.pd)

const clockHand = (p) => require('./motifs3.cjs').hourglass(p)

const scrollB = scroll

const lamp = (p) =>
  r(-6, -40, 12, 8, '#c39a45', 2) +
  path('M-26 32 L26 32 L16 -8 L-16 -8 Z', '#ffe08a') +
  path('M-26 32 L26 32 L16 -8 L-16 -8 Z', 'none', ` stroke="${gold}" stroke-width="3"`) +
  r(-16, -18, 32, 10, gold, 3) + c(0, 8, 7, '#fff4c2') +
  c(0, 8, 26, '#ffe08a', ' opacity=".4"')

const lantern = (p) =>
  r(-4, -48, 8, 10, steelD, 2) +
  path('M-20 -38 L20 -38 L14 30 L-14 30 Z', '#ffe08a', ` stroke="${gold}" stroke-width="3"`) +
  r(-22, -42, 44, 7, '#c39a45', 3) + r(-18, 26, 36, 8, '#c39a45', 3) + c(0, -4, 9, '#fff6c9')

const windowOpen = (p) =>
  r(-40, -44, 80, 84, '#d8ad80', 5) + r(-32, -36, 64, 68, '#bfe3f2', 2) +
  path('M-30 -34 L30 -2 L30 30 L-30 -2 Z', p.pl, ' opacity=".85"') +
  path('M-26 -28 L26 2', 'none', ` stroke="${p.cream}" stroke-width="3"`)

module.exports = {
  sword, staff, scroll, pen, brush, key, lock, shield, ring, crown, anklet, chains, gavel, scaleB,
  paper, stamp, ticket, envelope, bookStack, megaphone, mailbox, chess, trophy, hat, shoe, glasses,
  drumstick, needle, tube, pill, syringe, thermometer, money, coins, wallet, suitcase, plant,
  watering, spade, rake, hammer, axe, tree, treeBig, palm, bush, flower, cactus, mountain, hill,
  wave, river, water, pool, rain, cloud, cloudRain, moon, sun, star, seeds, wheat, apple, bread,
  fish, bird, butterfly, serpent, sheep, horse, camel, eagle, lamp, lantern, windowOpen,
  telescope, clockHand, bench, plough, loom, kiln
}

const harvest = (p) =>
  r(-20, -30, 40, 60, '#d9b064', 4) +
  path('M-20 -30 L-20 -44 L20 -44 L20 -30 Z', '#c49a4b') +
  path('M-8 -20 L-8 20 M8 -20 L8 20', 'none', ` stroke="#b88a3e" stroke-width="4"`)

const HGT = {
  sword: 106, staff: 100, scroll: 60, pen: 64, brush: 60, key: 44, lock: 50, shield: 82,
  ring: 56, crown: 52, anklet: 40, chains: 34, gavel: 58, scaleB: 60, paper: 80, stamp: 58,
  ticket: 48, envelope: 44, bookStack: 62, megaphone: 56, mailbox: 56, chess: 74, trophy: 78,
  hat: 34, shoe: 30, glasses: 24, drumstick: 44, needle: 72, tube: 64, pill: 30, syringe: 62,
  thermometer: 82, money: 44, coins: 40, wallet: 40, suitcase: 48, plant: 56, watering: 54,
  spade: 60, rake: 58, hammer: 56, axe: 66, tree: 88, treeBig: 116, palm: 96, bush: 30,
  flower: 74, cactus: 66, mountain: 90, hill: 40, wave: 40, river: 40, water: 30, pool: 24,
  rain: 30, cloud: 50, cloudRain: 84, moon: 60, sun: 84, star: 34, seeds: 28, wheat: 62,
  apple: 44, bread: 50, fish: 30, bird: 26, butterfly: 40, serpent: 26, sheep: 44, horse: 62,
  camel: 62, eagle: 30, lamp: 76, lantern: 84, windowOpen: 88, telescope: 58, clockHand: 70,
  bench: 52, plough: 44, loom: 80, kiln: 84, harvest: 60
}
for (const [k, v] of Object.entries(module.exports)) {
  if (HGT[k] !== undefined) module.exports[k].h = HGT[k]
}
