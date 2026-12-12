const M = require('./motifs.cjs')
const { r, c, e, path, line } = M

const wood = '#b07d4e'
const woodD = '#8a5f3a'
const steel = '#b9c2cc'
const steelD = '#8d99a6'
const gold = '#e7b25a'

const beads = (p) =>
  Array.from({ length: 11 }, (_, i) => {
    const a = -Math.PI / 2 + (i / 11) * Math.PI * 2
    return c(Math.cos(a) * 30, Math.sin(a) * 38, 6.5, gold)
  }).join('') +
  c(0, 38, 11, p.s, ` stroke="${gold}" stroke-width="3"`) +
  path('M0 49 Q-8 62 0 70', 'none', ` stroke="${gold}" stroke-width="3"`)

const prayerMat = (p) =>
  path('M-46 34 L-46 -20 Q-46 -38 -26 -38 L-8 -38 Q0 -50 8 -38 L26 -38 Q46 -38 46 -20 L46 34 Z', p.s) +
  path('M-36 26 L-36 -14 Q-36 -26 -22 -26 L-10 -26 Q0 -36 10 -26 L22 -26 Q36 -26 36 -14 L36 26 Z',
    'none', ` stroke="${p.pl}" stroke-width="3"`) +
  path('M-30 20 L-30 -8 M30 20 L30 -8', 'none', ` stroke="${p.pl}" stroke-width="3"`) +
  path('M0 -18 Q-14 4 0 18 Q14 4 0 -18 Z', 'none', ` stroke="${p.pl}" stroke-width="3"`)

const mosque = (p) =>
  r(-54, -4, 108, 44, p.cream, 4) +
  c(0, 40, 26, p.cream) +
  path('M-22 -4 Q-22 -30 0 -44 Q22 -30 22 -4 Z', p.p) +
  path('M-46 40 Q-46 6 -30 -2 L30 -2 Q46 6 46 40 Z', p.cream) +
  r(-8, 14, 16, 30, p.pd, 3) +
  c(-30, 20, 7, p.pl) + c(30, 20, 7, p.pl) +
  path('M0 -44 L0 -60', 'none', ` stroke="${gold}" stroke-width="4"`) +
  c(0, -64, 5, gold)

const minaret = (p) =>
  r(-9, -84, 18, 118, p.cream, 4) +
  r(-14, -92, 28, 10, p.p, 3) +
  path('M-9 -92 L0 -108 L9 -92 Z', p.p) +
  r(-16, -54, 32, 9, p.pd, 3) +
  path('M-16 -54 L-16 -64 L16 -64 L16 -54', 'none', ` stroke="${p.pd}" stroke-width="3"`) +
  c(0, -100, 3.5, gold) +
  r(-4, 22, 8, 12, p.pd, 2)

const mihrab = (p) =>
  path('M-40 40 L-40 -18 Q-40 -46 0 -56 Q40 -46 40 -18 L40 40 Z', p.p) +
  path('M-28 34 L-28 -14 Q-28 -34 0 -42 Q28 -34 28 -14 L28 34 Z', p.pl) +
  path('M-16 34 L-16 -8 Q-16 -22 0 -28 Q16 -22 16 -8 L16 34 Z', p.cream) +
  c(0, -6, 6, gold)

const kaaba = (p) =>
  r(-38, -30, 76, 70, '#2f3238', 3) +
  r(-38, -48, 76, 20, '#3c4048', 3) +
  r(-38, 4, 76, 15, gold) +
  path('M-38 -30 L38 -30', 'none', ` stroke="${gold}" stroke-width="4"`) +
  path('M-6 20 L6 20 L6 40 L-6 40 Z', '#1f2226')

const inkwell = (p) =>
  path('M-24 4 Q-30 26 -20 36 Q0 44 20 36 Q30 26 24 4 Z', p.ink) +
  e(0, 4, 24, 8, '#4a4f57') +
  r(-6, -10, 12, 16, '#4a4f57', 3) +
  path('M0 30 Q-6 24 0 18 Q6 24 0 30 Z', p.s, ' opacity=".7"')

const quill = (p) =>
  `<g transform="rotate(-28)">` +
  path('M-2 40 L-2 -6', 'none', ` stroke="${p.ink}" stroke-width="3"`) +
  path('M-2 -6 Q-20 -34 4 -58 Q22 -38 10 -14 Q4 -4 -2 -6 Z', p.cream, ` stroke="${p.pl}" stroke-width="2"`) +
  path('M-2 -6 L4 -50', 'none', ` stroke="${p.pl}" stroke-width="1.8"`) + `</g>`

const tablet = (p) =>
  r(-30, -44, 60, 84, p.cream, 5, ` stroke="${p.pl}" stroke-width="3"`) +
  r(-24, -38, 48, 70, 'none', 3, ` stroke="${p.pl}" stroke-width="2" opacity=".6"`) +
  path('M-18 -26 L18 -26 M-18 -14 L18 -14 M-18 -2 L8 -2 M-18 10 L18 10 M-18 22 L2 22', 'none',
    ` stroke="${p.p}" stroke-width="3.5" stroke-linecap="round"`)

const hangingLamp = (p) =>
  path('M0 -74 L0 -58', 'none', ` stroke="${steelD}" stroke-width="3"`) +
  path('M0 -58 L24 -40 L14 30 L-14 30 L-24 -40 Z', '#ffe08a', ` stroke="${gold}" stroke-width="3"`) +
  path('M-24 -40 L24 -40 L16 -52 L-16 -52 Z', gold) +
  r(-10, 26, 20, 8, gold, 3) +
  c(0, -6, 9, '#fff6c9') +
  c(0, -6, 30, '#ffe08a', ' opacity=".25"')

const banner = (p) =>
  path('M-26 -62 L26 -62 L26 34 L14 22 L0 34 L-14 22 L-26 34 Z', p.s) +
  path('M-26 -62 L26 -62 L26 -48 L-26 -48 Z', p.sd) +
  path('M-10 -30 Q0 -38 10 -30 Q6 -22 0 -22 Q-6 -22 -10 -30 Z', gold) +
  r(-4, -48, 8, 14, gold, 2)

const seal = (p) =>
  c(0, 4, 26, p.sd) + c(0, 4, 18, p.s) +
  path('M-8 4 L-2 12 L10 -4', 'none', ` stroke="${p.cream}" stroke-width="4" stroke-linecap="round"`) +
  path('M0 -22 Q10 -30 18 -22 Q14 -10 0 -12 Q-14 -10 -18 -22 Q-10 -30 0 -22 Z', '#c9584a')

const stone = (p) =>
  path('M-28 30 Q-34 6 -18 -10 Q-4 -24 14 -18 Q30 -10 30 8 Q30 26 12 32 Z', '#9aa0a8') +
  path('M-18 -6 Q-6 -18 10 -12', 'none', ` stroke="#b6bcc4" stroke-width="3"`) +
  c(4, 8, 3, '#7f858d')

const well2 = (p) => require('./motifs2.cjs').well(p)

const tent2 = (p) => require('./motifs3.cjs').tent(p)

const datePalm = (p) =>
  path('M-8 40 Q-14 -6 -4 -40 L4 -40 Q6 -4 8 40 Z', '#a9744a') +
  [[-46, -26], [-30, -48], [-6, -58], [20, -50], [42, -30]]
    .map(([x, y]) => path(`M0 -44 Q${x * 0.6} ${y - 16} ${x} ${y} Q${x * 0.7} ${y + 12} 0 -40 Z`, p.leaf))
    .join('') +
  c(-14, -40, 5, '#c08850') + c(-4, -46, 5, '#c08850') + c(6, -40, 4, '#c08850')

const garden = (p) =>
  path('M-56 34 L56 34 L44 40 L-44 40 Z', p.pd) +
  [[-38, -18], [-18, -26], [4, -20], [26, -28], [44, -16]]
    .map(([x, y]) => c(x, y, 9, p.leaf) + r(x - 1, y, 2, 22, p.pd)).join('') +
  path('M-56 34 Q0 22 56 34', 'none', ` stroke="${p.pd}" stroke-width="3"`)

const thread = (p) =>
  `<g transform="rotate(-16)">` + e(0, -20, 10, 10, p.cream, ` stroke="${p.pl}" stroke-width="3"`) +
  e(0, -20, 3.5, 3.5, p.pl) +
  path('M0 -10 Q14 30 -10 58 Q-24 74 -6 82', 'none', ` stroke="${p.sd}" stroke-width="2.5"`) + `</g>`

const whisper = (p) =>
  c(-18, 0, 16, 'none', ` stroke="${p.pl}" stroke-width="3"`) +
  c(18, 0, 16, 'none', ` stroke="${p.pl}" stroke-width="3"`) +
  c(-18, 0, 9, p.s, ' opacity=".8"') + c(18, 0, 9, p.sd, ' opacity=".8"') +
  path('M-4 0 L4 0', 'none', ` stroke="${p.pl}" stroke-width="3"`)

const veil = (p) =>
  path('M0 -34 Q-34 -30 -36 14 Q-36 40 -18 44 L-18 56 L18 56 L18 44 Q36 40 36 14 Q34 -30 0 -34 Z', p.pl) +
  c(-9, -6, 3, p.ink) + c(9, -6, 3, p.ink)

const pigeon = (p) =>
  path('M-26 6 Q-6 -16 12 0 Q26 10 34 -8 L34 12 Q22 4 12 10 Q-6 24 -26 6 Z', p.cream) +
  c(-16, 0, 2.5, p.ink) + path('M-30 4 L-40 0 L-30 10 Z', p.sd)

const scrollSeal = (p) =>
  require('./motifs4.cjs').scroll(p) + c(26, 26, 9, '#c9584a') + c(26, 26, 4, '#e07a6a')

const target = (p) =>
  c(0, 0, 44, p.cream, ` stroke="${p.pd}" stroke-width="4"`) +
  c(0, 0, 31, p.s) + c(0, 0, 18, p.cream) + c(0, 0, 7, p.pd) +
  path('M0 0 L26 -22', 'none', ` stroke="${woodD}" stroke-width="5" stroke-linecap="round"`) +
  path('M20 -26 L32 -30 L30 -18 Z', p.sd)

module.exports = {
  beads, prayerMat, mosque, minaret, mihrab, kaaba, inkwell, quill, tablet, hangingLamp,
  banner, seal, stone, well2, tent2, datePalm, garden, thread, whisper, veil, pigeon, scrollSeal,
  target
}

const HGT = {
  beads: 78, prayerMat: 74, mosque: 106, minaret: 116, mihrab: 96, kaaba: 82, inkwell: 44,
  quill: 62, tablet: 84, hangingLamp: 88, banner: 96, seal: 50, stone: 44, well2: 96, tent2: 88,
  datePalm: 100, garden: 60, thread: 74, whisper: 34, veil: 90, pigeon: 30, scrollSeal: 64,
  target: 88
}
for (const [k, v] of Object.entries(module.exports)) {
  if (HGT[k] !== undefined) module.exports[k].h = HGT[k]
}
