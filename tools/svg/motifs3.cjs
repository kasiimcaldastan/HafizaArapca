const M = require('./motifs.cjs')
const { r, c, e, path, line } = M

const wood = '#b07d4e'
const woodD = '#8a5f3a'
const steel = '#b9c2cc'
const steelD = '#8d99a6'
const gold = '#e7b25a'

// --- containers / structures ------------------------------------------------
const chest = (p) =>
  r(-46, -20, 92, 52, wood, 5) + r(-46, -24, 92, 12, woodD, 5) +
  r(-4, -24, 8, 56, gold) + c(0, 2, 6, gold)

const jar = (p) =>
  path('M-22 -18 Q-30 8 -20 34 Q0 46 20 34 Q30 8 22 -18 Z', p.p) +
  r(-24, -30, 48, 14, p.pd, 5) + path('M-22 -18 Q0 -22 22 -18', 'none', `stroke="${p.pd}" stroke-width="4"`)

const basket = (p) =>
  path('M-40 -6 Q-44 34 0 38 Q44 34 40 -6 Z', '#c79a6d') +
  path('M-40 -6 Q-20 4 0 2 Q20 4 40 -6', 'none', `stroke="${woodD}" stroke-width="4"`) +
  path('M-28 4 Q-30 24 -16 32 M-8 6 Q-8 26 0 32 M12 6 Q12 26 18 32 M28 4 Q30 24 16 32', 'none',
    `stroke="${woodD}" stroke-width="3"`) +
  r(-42, -14, 84, 10, '#d8ad80', 5)

const pot = (p) =>
  path('M-24 -6 L24 -6 L18 26 L-18 26 Z', '#c97b4a') +
  r(-28, -14, 56, 10, '#b06a3d', 3) +
  path('M-18 -14 Q-22 -34 -10 -44 M0 -14 Q-4 -40 8 -48 M18 -14 Q22 -32 12 -42', 'none',
    `stroke="${p.leaf}" stroke-width="5" stroke-linecap="round"`)

const crate = (p) =>
  r(-36, -6, 72, 48, '#c79a6d', 3) +
  path('M-36 -6 L36 42 M36 -6 L-36 42 M-36 20 L36 20', 'none', `stroke="${woodD}" stroke-width="5"`) +
  r(-40, -14, 80, 10, wood, 3)

const bottle = (p) =>
  path('M-9 -46 L9 -46 L9 -30 Q20 -22 20 6 Q20 36 0 36 Q-20 36 -20 6 Q-20 -22 -9 -30 Z', '#8fc7e8') +
  r(-11, -52, 22, 8, steelD, 3) + r(-9, -8, 18, 20, '#e9f5fb', 2)

const sack = (p) =>
  path('M-8 -30 Q-36 -20 -36 12 Q-36 42 0 44 Q36 42 36 12 Q36 -20 8 -30 Z', '#d8b78a') +
  path('M-14 -32 L14 -32 L10 -22 L-10 -22 Z', '#b8946a') +
  path('M-14 -32 Q0 -40 14 -32', 'none', `stroke="#8e7048" stroke-width="4"`) +
  r(-14, 4, 28, 16, '#c49a6b', 3)

const bell = (p) =>
  path('M0 -34 Q-26 -34 -26 -6 Q-26 14 -34 24 L34 24 Q26 14 26 -6 Q26 -34 0 -34 Z', gold) +
  c(0, 30, 7, gold) + r(-5, -44, 10, 10, gold, 3) +
  path('M-18 -2 Q-18 -22 0 -26', 'none', `stroke="#f5d59a" stroke-width="3"`)

const trumpet = (p) =>
  path('M-44 6 L10 -4 L12 8 L-44 18 Z', gold) +
  path('M10 -4 L12 8 L34 -12 L34 24 Z', gold) +
  path('M34 -12 L44 -18 L44 30 L34 24 Z', gold) +
  c(-46, 12, 5, gold) + r(-4, -8, 8, 10, '#c99a3d', 2)

const drum = (p) =>
  r(-28, -20, 56, 44, '#d9694f', 18) +
  e(0, -20, 28, 9, '#f6dfc9') + e(0, -20, 28, 9, 'none', `stroke="${woodD}" stroke-width="3"`) +
  path('M-28 -10 L-40 -26 M28 -10 L40 -26', 'none', `stroke="${wood}" stroke-width="4" stroke-linecap="round"`)

const lampPost = (p) =>
  r(-4, -70, 8, 88, steelD, 3) +
  path('M4 -66 Q26 -66 26 -46', 'none', `stroke="${steelD}" stroke-width="6"`) +
  path('M16 -46 L36 -46 L32 -26 L20 -26 Z', '#ffe08a') +
  r(12, -50, 28, 6, steelD, 3) + e(0, 20, 16, 5, p.ink, ' opacity=".3"')

const fire = (p) =>
  path('M0 22 Q-26 20 -22 -4 Q-18 -26 0 -34 Q2 -22 10 -18 Q22 -12 18 6 Q15 20 0 22 Z', '#f08a3c') +
  path('M0 20 Q-14 19 -12 2 Q-10 -12 0 -18 Q2 -8 8 -6 Q14 0 12 10 Q10 18 0 20 Z', '#ffd05a')

const candle = (p) =>
  r(-8, -24, 16, 46, p.cream, 4) +
  path('M0 -24 Q-8 -32 0 -40 Q8 -32 0 -24 Z', '#ffd05a') +
  path('M0 -32 Q-4 -38 0 -44 Q4 -38 0 -32 Z', '#fff2b8') +
  e(0, 22, 22, 6, p.ink, ' opacity=".18"')

const torch = (p) =>
  path('M-5 20 L5 20 L4 -14 L-4 -14 Z', wood) +
  path('M-14 -14 L14 -14 L10 -30 L-10 -30 Z', steelD) +
  path('M0 -30 Q-18 -44 -8 -60 Q-2 -50 0 -46 Q4 -58 10 -56 Q18 -40 0 -30 Z', '#f08a3c') +
  path('M0 -34 Q-8 -44 -2 -54 Q4 -46 0 -34 Z', '#ffd05a')

const windowFrame = (p) =>
  r(-40, -46, 80, 88, '#d8ad80', 6) +
  r(-32, -38, 64, 72, '#bfe3f2', 3) +
  r(-3, -38, 6, 72, '#d8ad80', 2) + r(-32, -3, 64, 6, '#d8ad80', 2) +
  path('M-24 -30 L-10 -12 M-4 -32 L16 -8', 'none', `stroke="${p.cream}" stroke-width="4" stroke-linecap="round" opacity=".85"`)

const gate = (p) =>
  r(-46, -44, 92, 88, '#8f9aa6', 4) +
  path('M-46 -44 L46 -44 M-46 -16 L46 -16 M-46 12 L46 12 M-46 -44 L-46 44 M-14 -44 L-14 44 M14 -44 L14 44 M46 -44 L46 44',
    'none', `stroke="${steelD}" stroke-width="5"`) +
  path('M-46 -44 L-54 -56 M46 -44 L54 -56', 'none', `stroke="${steelD}" stroke-width="6"`)

const fence = (p) =>
  [-42, -14, 14, 42].map((x) => {
    const tip = `<path d="M${x - 7} -30 L${x} -46 L${x + 7} -30 Z" fill="${wood}"/>`
    return tip + r(x - 7, -30, 14, 74, wood, 3)
  }).join('') + r(-46, -12, 92, 8, woodD, 3) + r(-46, 22, 92, 8, woodD, 3)

const ladder = (p) =>
  path('M-10 -50 L-14 46 M10 -50 L14 46', 'none', `stroke="${wood}" stroke-width="7" stroke-linecap="round"`) +
  [-40, -22, -4, 14, 32].map((y) => path(`M-12 ${y} L12 ${y + 2}`, 'none', `stroke="${woodD}" stroke-width="5"`)).join('')

const stairs = (p) =>
  path('M-52 34 L-52 10 L-24 10 L-24 -10 L4 -10 L4 -30 L32 -30 L32 34 Z', '#cfd6de') +
  path('M-52 34 L32 34', 'none', `stroke="${steelD}" stroke-width="4"`)

const pillar = (p) =>
  r(-18, -56, 36, 88, p.cream, 3) +
  r(-26, -66, 52, 12, p.pl, 3) + r(-26, 26, 52, 12, p.pl, 3) +
  [-40, -20, 0, 20].map((y) => path(`M-14 ${y} L14 ${y}`, 'none', `stroke="${p.pl}" stroke-width="4" opacity=".6"`)).join('')

const tent = (p) =>
  path('M0 -48 L48 40 L-48 40 Z', p.s) +
  path('M0 -48 L48 40 L8 40 Z', p.sd, ' opacity=".45"') +
  path('M0 -48 L0 40', 'none', `stroke="${p.sd}" stroke-width="3"`) +
  path('M-14 40 L0 -6 L14 40 Z', p.sd) +
  r(-2, -60, 4, 14, wood, 2)

const sail = (p) =>
  r(-2, -56, 4, 96, wood, 2) +
  path('M2 -52 L40 -6 L2 -6 Z', p.cream) +
  path('M-2 -46 L-34 -6 L-2 -6 Z', p.pl) +
  path('M-2 14 L-34 40 L2 40 Z', p.s)

const ship = (p) =>
  path('M-52 6 Q-46 34 0 34 Q46 34 52 6 Z', p.pd) +
  r(-2, -50, 4, 58, wood, 2) +
  path('M2 -46 L40 -6 L2 -6 Z', p.cream) +
  path('M-2 -40 L-32 -8 L-2 -8 Z', p.pl) +
  path('M-50 6 Q0 16 50 6', 'none', `stroke="${p.sd}" stroke-width="4"`)

const car = (p) =>
  path('M-54 10 L-44 -14 L-16 -14 L-6 -30 L22 -30 L32 -14 L50 -14 L54 10 Z', p.s) +
  path('M-8 -26 L-16 -14 L12 -14 L12 -26 Z', p.cream) + path('M16 -26 L16 -14 L28 -14 L22 -26 Z', p.cream) +
  c(-30, 12, 11, p.ink) + c(30, 12, 11, p.ink) + c(-30, 12, 4, steel) + c(30, 12, 4, steel)

const bus = (p) =>
  r(-54, -40, 108, 68, p.s, 8) +
  [-42, -18, 6, 30].map((x) => r(x, -32, 20, 18, p.cream, 3)).join('') +
  c(-32, 30, 10, p.ink) + c(32, 30, 10, p.ink) +
  r(-54, 4, 108, 6, p.sd, 2)

const bicycle = (p) =>
  c(-30, 10, 20, 'none', `stroke="${p.ink}" stroke-width="5"`) + c(30, 10, 20, 'none', `stroke="${p.ink}" stroke-width="5"`) +
  path('M-30 10 L-8 -16 L14 10 L-30 10 M-8 -16 L2 -16 M14 10 L6 -22 M22 -22 L6 -22 M22 -22 L26 -10',
    'none', `stroke="${p.sd}" stroke-width="4" stroke-linecap="round"`) +
  path('M-8 -16 L-12 -26 L2 -26', 'none', `stroke="${p.sd}" stroke-width="4" stroke-linecap="round"`)

const plane = (p) =>
  path('M-52 4 L44 -6 L52 2 L20 10 L40 26 L28 30 L2 12 L-26 16 L-40 26 L-46 22 L-36 10 Z', p.cream) +
  path('M-52 4 L44 -6 L52 2 L20 10 Z', p.pl)

const rocket = (p) =>
  path('M0 -56 Q22 -34 22 6 L-22 6 Q-22 -34 0 -56 Z', p.cream) +
  path('M0 -56 Q22 -34 22 6 L0 6 Z', p.pl, ' opacity=".5"') +
  c(0, -24, 8, p.s) +
  path('M-22 0 L-34 22 L-12 12 Z', p.sd) + path('M22 0 L34 22 L12 12 Z', p.sd) +
  path('M-10 8 L0 34 L10 8 Z', '#f08a3c')

const kite = (p) =>
  path('M0 -50 L28 -12 L0 30 L-28 -12 Z', p.s) +
  path('M0 -50 L28 -12 L0 -12 Z', p.sd, ' opacity=".45"') +
  path('M0 30 Q-14 48 2 62 Q16 76 4 88', 'none', `stroke="${p.pd}" stroke-width="3" stroke-linecap="round"`)

const balloon = (p) =>
  e(0, -18, 28, 34, p.s) +
  path('M-8 14 L0 22 L8 14 Z', p.sd) +
  path('M0 22 L-8 40 L8 40 Z', 'none', `stroke="${p.pd}" stroke-width="3"`) +
  r(-12, 40, 24, 16, wood, 3)

const ball = (p) => c(0, 0, 24, p.s) + path('M-24 0 Q0 -14 24 0 Q0 14 -24 0 Z', p.cream, ' opacity=".65"') +
  path('M0 -24 Q-8 0 0 24 M0 -24 Q8 0 0 24', 'none', `stroke="${p.pd}" stroke-width="3" opacity=".7"`)

const gift = (p) =>
  r(-30, -8, 60, 44, p.s, 4) + r(-30, -20, 60, 14, p.sd, 4) +
  r(-5, -20, 10, 56, gold) +
  path('M-5 -20 Q-28 -38 -36 -24 Q-32 -12 -5 -20 Z', gold) +
  path('M5 -20 Q28 -38 36 -24 Q32 -12 5 -20 Z', gold)

const bag = (p) =>
  path('M-30 0 L-26 44 L26 44 L30 0 Z', '#b57a4a') +
  path('M-16 0 L-16 -16 Q0 -30 16 -16 L16 0', 'none', `stroke="${woodD}" stroke-width="6"`) +
  r(-30, -4, 60, 10, woodD, 4)

const umbrella = (p) =>
  path('M-52 -8 Q-50 -54 0 -54 Q50 -54 52 -8 Q30 -22 0 -8 Q-30 -22 -52 -8 Z', p.s) +
  path('M0 -8 Q-30 -22 -52 -8 M0 -8 Q30 -22 52 -8', 'none', `stroke="${p.sd}" stroke-width="2.5"`) +
  r(-2, -8, 4, 54, wood, 2) + path('M2 46 Q14 46 14 32', 'none', `stroke="${wood}" stroke-width="4"`)

const flag = (p) =>
  r(-3, -58, 6, 96, wood, 3) +
  path('M3 -58 Q30 -52 44 -56 L44 -22 Q30 -18 3 -26 Z', p.s) +
  e(0, 40, 22, 6, p.ink, ' opacity=".18"')

const signpost = (p) =>
  r(-5, -50, 10, 100, wood, 3) +
  path('M5 -44 L52 -44 L60 -32 L52 -20 L5 -20 Z', p.s) +
  path('M5 -8 L-42 -8 L-50 4 L-42 16 L5 16 Z', p.sd)

const notice = (p) =>
  r(-32, -44, 64, 80, p.cream, 3, ` stroke="${p.pl}" stroke-width="3"`) +
  c(0, -44, 6, steelD) +
  path('M-22 -28 L22 -28 M-22 -16 L22 -16 M-22 -4 L14 -4 M-22 8 L22 8 M-22 20 L6 20', 'none',
    `stroke="${p.pl}" stroke-width="4" stroke-linecap="round"`)
notice.h = 90

const map = (p) =>
  r(-44, -34, 88, 64, '#efe6cd', 4) +
  path('M-30 24 Q-12 -6 6 6 Q24 18 34 -22', 'none', `stroke="${p.pd}" stroke-width="4" stroke-dasharray="7 6"`) +
  c(-30, 22, 5, p.s) + c(34, -22, 5, p.s) +
  path('M-44 -34 L-34 -24 M44 -34 L34 -24', 'none', `stroke="#d9cba6" stroke-width="3"`)

const compass = (p) =>
  c(0, 0, 40, p.cream, ` stroke="${gold}" stroke-width="6"`) +
  c(0, 0, 30, 'none', ` stroke="${p.pl}" stroke-width="2"`) +
  path('M0 -26 L7 0 L0 26 L-7 0 Z', '#d9694f') +
  path('M0 26 L7 0 L0 -26 Z', p.ink, ' opacity=".35"') +
  c(0, 0, 4, p.ink)

const anchor = (p) =>
  c(0, -44, 9, 'none', `stroke="${steelD}" stroke-width="6"`) +
  r(-4, -36, 8, 66, steelD, 3) +
  r(-20, -26, 40, 8, steelD, 3) +
  path('M-34 4 Q-30 42 0 42 Q30 42 34 4', 'none', `stroke="${steelD}" stroke-width="7" stroke-linecap="round"`) +
  path('M-34 4 L-44 12 M34 4 L44 12', 'none', `stroke="${steelD}" stroke-width="6"`)

const hourglass = (p) =>
  r(-24, -52, 48, 8, wood, 3) + r(-24, 42, 48, 8, wood, 3) +
  path('M-22 -44 L22 -44 L-2 0 L22 40 L-22 40 L2 0 Z', 'none', `stroke="${wood}" stroke-width="5"`) +
  path('M-17 -40 L17 -40 L0 -4 Z', gold) +
  path('M-14 34 L14 34 L0 4 Z', gold, ' opacity=".8"')

const sunClock = (p) =>
  c(0, 0, 36, p.cream, ` stroke="${p.pd}" stroke-width="5"`) +
  c(0, 0, 4, p.pd) + line(0, 0, 0, -24, p.ink, 4) + line(0, 0, 15, 8, p.ink, 4) +
  [0, 1, 2, 3].map((i) => {
    const a = (i * Math.PI) / 2
    return c(Math.cos(a) * 27, Math.sin(a) * 27, 2.5, p.pd)
  }).join('')

const scale = (p) =>
  r(-3, -52, 6, 70, steelD, 3) + r(-32, -52, 64, 6, steelD, 3) +
  path('M-32 -46 L-20 6 L-8 -46', 'none', `stroke="${steelD}" stroke-width="2"`) +
  path('M32 -46 L20 6 L8 -46', 'none', `stroke="${steelD}" stroke-width="2"`) +
  path('M-38 6 A18 12 0 0 0 -2 6 Z', p.s) + path('M2 6 A18 12 0 0 0 38 6 Z', p.sd) +
  r(-22, 18, 44, 7, steelD, 3)

module.exports = {
  chest, jar, basket, pot, crate, bottle, sack, bell, trumpet, drum, lampPost, fire, candle,
  torch, windowFrame, gate, fence, ladder, stairs, pillar, tent, sail, ship, car, bus, bicycle,
  plane, rocket, kite, balloon, ball, gift, bag, umbrella, flag, signpost, notice, map, compass,
  anchor, hourglass, sunClock, scale
}

const HGT = {
  chest: 72, jar: 64, basket: 52, pot: 56, crate: 56, bottle: 88, sack: 76, bell: 80,
  trumpet: 48, drum: 56, lampPost: 96, fire: 58, candle: 68, torch: 66, windowFrame: 92,
  gate: 88, fence: 70, ladder: 96, stairs: 64, pillar: 78, tent: 88, sail: 96, ship: 84,
  car: 44, bus: 68, bicycle: 52, plane: 40, rocket: 90, kite: 80, balloon: 78, ball: 48,
  gift: 52, bag: 44, umbrella: 62, flag: 60, signpost: 100, notice: 90, map: 64, compass: 80,
  anchor: 86, hourglass: 70, sunClock: 72, scale: 60
}
for (const [k, v] of Object.entries(module.exports)) {
  if (HGT[k] !== undefined) module.exports[k].h = HGT[k]
}
