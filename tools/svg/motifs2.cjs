const { r, c, e, path, line } = require('./motifs.cjs')

const castle = (p) =>
  // main wall
  r(-52, -6, 104, 54, p.cream, 4) +
  // battlement crenellations on wall
  [[-52, 8], [-32, 8], [-12, 8], [8, 8], [28, 8]]
    .map(([x, w]) => r(x, -18, w + 4, 14, p.cream, 2)).join('') +
  // left tower
  r(-66, -30, 30, 78, p.cream, 4) +
  r(-70, -44, 38, 18, p.pd, 3) +
  path('M-70 -44 L-51 -62 L-32 -44 Z', p.sd) +
  r(-60, -20, 10, 12, p.pl, 2) + r(-42, -20, 10, 12, p.pl, 2) +
  // right tower
  r(36, -34, 30, 82, p.cream, 4) +
  r(32, -48, 38, 18, p.pd, 3) +
  path('M32 -48 L51 -66 L70 -48 Z', p.sd) +
  r(42, -24, 10, 12, p.pl, 2) + r(58, -24, 10, 12, p.pl, 2) +
  // gate
  path('M-16 48 L-16 16 Q0 0 16 16 L16 48 Z', p.pd) +
  path('M-16 48 L-16 16 Q0 0 16 16 L16 48 Z', 'none', ` stroke="${p.sd}" stroke-width="3"`) +
  // flag
  r(-2, -86, 4, 30, '#a9744a', 2) +
  path('M2 -86 L34 -77 L2 -68 Z', p.s)

const kite = (p) =>
  path('M0 -44 L26 -12 L0 26 L-26 -12 Z', p.s) +
  path('M0 -44 L26 -12 L0 -12 Z', p.sd, ' opacity=".45"') +
  path('M0 -44 L0 26 M-26 -12 L26 -12', 'none', ` stroke="${p.cream}" stroke-width="2" opacity=".8"`) +
  path('M0 26 Q-14 44 2 58 Q16 72 4 84', 'none', ` stroke="${p.pd}" stroke-width="3" stroke-linecap="round"`)

const palm = (p, x, rot) => {
  const skin = p.skin
  const skinD = p.skinD
  const finger = (dx, w, h) => r(dx - w / 2, -h, w, h + 10, skin, w / 2 + 1)
  let g = ''
  g += finger(-10.5, 9, 40) + finger(-0.5, 9.5, 47) + finger(9.5, 9, 43) + finger(18.5, 8, 34)
  g += path('M-16 -12 Q-19 14 -13 42 Q0 52 14 42 Q20 14 17 -12 Z', skin)
  g += path('M14 0 Q19 16 13 42 Q6 48 0 47 Q10 34 9 0 Z', skinD, ' opacity=".28"')
  g += path('M-13 6 Q-6 12 2 9', 'none', ` stroke="${skinD}" stroke-width="2.2" stroke-linecap="round"`)
  return `<g transform="translate(${x} 0) rotate(${rot})">${g}</g>`
}

const hands = (p) =>
  palm(p, -17, -9) +
  palm(p, 17, 9) +
  path('M-44 46 Q-22 34 0 40 Q22 34 44 46', 'none', ` stroke="${p.pd}" stroke-width="10" stroke-linecap="round"`)
hands.h = 108

const desk = (p) =>
  r(-70, 0, 140, 12, '#c79a6d', 4) + r(-62, 12, 10, 44, '#a97e53', 3) + r(52, 12, 10, 44, '#a97e53', 3) +
  r(-70, 0, 140, 4, '#d8ad80', 2)

const table = (p) =>
  e(0, 0, 64, 18, '#c79a6d') + e(0, -4, 64, 18, '#d8ad80') +
  r(-8, 16, 16, 34, '#a97e53', 3) + e(0, 52, 32, 8, p.pd, ' opacity=".4"')

const door = (p) =>
  r(-34, -46, 68, 92, p.pd, 6) +
  r(-26, -38, 52, 84, p.s, 3) +
  r(-18, -30, 36, 30, p.pl, 3) +
  r(-18, 8, 36, 30, p.pl, 3) +
  c(16, 2, 4, '#e0b25e') +
  e(0, 50, 52, 8, p.pd, ' opacity=".35"')

const shroud = (p) =>
  path('M0 -40 Q-40 -34 -44 20 Q-44 44 -24 48 L-24 60 L24 60 L24 48 Q44 44 44 20 Q40 -34 0 -40 Z', p.cream) +
  path('M-20 -24 Q-26 0 -20 20 M20 -24 Q26 0 20 20 M-12 -30 Q-16 -4 -12 26 M12 -30 Q16 -4 12 26', 'none',
    ` stroke="${p.pl}" stroke-width="3" stroke-linecap="round"`) +
  c(-9, -14, 3, p.ink) + c(9, -14, 3, p.ink)

const cross = (p) =>
  r(-9, -34, 18, 68, p.s, 5) + r(-26, -14, 52, 18, p.s, 5)

const train = (p) =>
  r(-60, -16, 96, 46, p.s, 10) +
  r(-52, -8, 28, 20, p.cream, 4) + r(-16, -8, 28, 20, p.cream, 4) +
  r(-60, 30, 96, 8, p.pd, 4) +
  c(-42, 42, 9, p.ink) + c(-14, 42, 9, p.ink) + c(24, 42, 9, p.ink) +
  path('M36 6 L62 2 L62 20 L36 24 Z', p.pd) +
  c(40, -2, 6, '#ffe08a') +
  line(-70, 44, 70, 44, p.pd, 4)

const plate = (p) =>
  e(0, 10, 58, 24, p.paper, ` stroke="${p.pl}" stroke-width="3"`) +
  e(0, 6, 42, 16, '#f5ead9') +
  path('M-28 2 Q-22 -20 0 -16 Q22 -20 28 2 Q20 14 0 12 Q-20 14 -28 2 Z', '#cf8b5a') +
  path('M-8 -8 Q-2 -14 4 -8', 'none', ` stroke="${p.paper}" stroke-width="3" stroke-linecap="round"`) +
  path('M-34 -6 L-40 -26 M-34 -6 L-44 -18', 'none', ` stroke="#c9d3dc" stroke-width="3" stroke-linecap="round"`) +
  path('M34 -8 L40 -28 M34 -8 L44 -20', 'none', ` stroke="#c9d3dc" stroke-width="3" stroke-linecap="round"`)

const chessKing = (p) =>
  r(-8, -44, 16, 90, p.cream, 4) +
  r(-18, 34, 36, 12, p.cream, 3) + r(-14, 46, 28, 10, p.cream, 3) +
  c(0, -6, 15, p.cream) + r(-14, -28, 28, 8, p.s) +
  path('M0 -44 L0 -64 M-10 -54 L10 -54', 'none', ` stroke="${p.s}" stroke-width="6" stroke-linecap="round"`)

const rope = (p) =>
  path('M-90 40 Q-40 -30 10 10 Q60 50 100 -20', 'none', ` stroke="#b98a5c" stroke-width="9" stroke-linecap="round"`) +
  path('M-90 46 Q-40 -22 10 18 Q60 58 100 -12', 'none', ` stroke="#8e6540" stroke-width="4" stroke-linecap="round" opacity=".6"`)

const well = (p) =>
  r(-40, -6, 80, 48, '#b0855b', 4) +
  r(-46, -14, 92, 12, '#8e6540', 4) +
  path('M-44 -14 L-28 -52 L28 -52 L44 -14', 'none', ` stroke="#8e6540" stroke-width="7" stroke-linecap="round"`) +
  e(0, -6, 30, 8, '#4f6f8f') +
  r(-3, -52, 6, 46, '#c79a6d') + c(0, 24, 4, '#8e6540')

const mirror = (p) =>
  c(0, 0, 40, '#cfe3f2', ` stroke="#e0b25e" stroke-width="7"`) +
  path('M-22 -16 Q-8 -30 10 -18', 'none', ` stroke="${p.cream}" stroke-width="6" stroke-linecap="round" opacity=".9"`) +
  r(-6, 40, 12, 18, '#e0b25e', 3) + e(0, 60, 22, 6, '#e0b25e')

const footprints = (p) =>
  [[-40, 6, -12], [-6, 22, 8], [28, 4, -8]]
    .map(([x, y, rot]) =>
      `<g transform="translate(${x} ${y}) rotate(${rot})">` +
      e(0, 0, 10, 15, p.pd) + c(-3, -16, 4, p.pd) + c(4, -17, 3.5, p.pd) + c(9, -13, 3, p.pd) +
      `</g>`)
    .join('')

const glove = (p) =>
  path('M0 34 L-22 34 Q-28 34 -28 26 L-28 -2 Q-28 -10 -22 -10 Q-16 -10 -16 -2 L-16 -22 Q-16 -30 -10 -30 Q-4 -30 -4 -22 L-4 -28 Q-4 -36 2 -36 Q8 -36 8 -28 L8 -22 Q8 -30 14 -30 Q20 -30 20 -22 L20 8 Q20 34 0 34 Z', p.s) +
  r(-24, 30, 44, 12, p.sd, 5) +
  path('M-16 6 L-16 20 M-2 2 L-2 20 M12 6 L12 20', 'none', ` stroke="${p.sd}" stroke-width="2.5"`)

const eye = (p) =>
  path('M-54 0 Q0 -44 54 0 Q0 44 -54 0 Z', p.cream, ` stroke="${p.pd}" stroke-width="4"`) +
  c(0, 0, 22, p.pd) + c(0, 0, 11, p.ink) + c(-7, -7, 5, p.cream) +
  path('M-46 -30 L-58 -44 M0 -40 L0 -56 M46 -30 L58 -44', 'none', ` stroke="${p.pd}" stroke-width="4" stroke-linecap="round"`)

const tap = (p) =>
  path('M-6 -46 L-6 -18 L38 -18 Q56 -18 56 0 L56 16', 'none', ` stroke="#9aa3ae" stroke-width="11" stroke-linecap="round"`) +
  r(-20, -52, 30, 12, '#7f8894', 4) +
  path('M50 16 Q50 26 56 30 Q62 26 62 16 Z', '#8fc7e8') +
  path('M56 30 L56 40 M50 36 L56 44 M62 36 L56 44', 'none', ` stroke="#8fc7e8" stroke-width="3" stroke-linecap="round"`) +
  path('M16 46 Q16 54 22 58 Q28 54 28 46 Z', '#8fc7e8')

const question = (p) =>
  path('M-20 -30 Q-20 -56 4 -56 Q30 -56 30 -32 Q30 -14 6 -6 L6 6', 'none',
    ` stroke="${p.p} " stroke-width="13" stroke-linecap="round"`) +
  c(4, 28, 8, p.p) +
  path('M-20 -30 Q-20 -56 4 -56 Q30 -56 30 -32 Q30 -14 6 -6 L6 6', 'none',
    ` stroke="${p.pd}" stroke-width="13" stroke-linecap="round" opacity=".35"`)

const hive = (p) =>
  [-22, 0, 22].map((y) =>
    [-26, 0, 26].map((x) => c(x + (y % 44 ? 0 : 13), y, 15, 'none', ` stroke="#e0b25e" stroke-width="5"`)).join('')
  ).join('') +
  c(0, 0, 6, '#5a4632') +
  path('M-26 40 Q0 54 26 40', 'none', ` stroke="#c39a45" stroke-width="5" stroke-linecap="round"`)

const flower = (p) =>
  [0, 72, 144, 216, 288].map((a) => {
    const rad = (a * Math.PI) / 180
    return c(Math.cos(rad) * 17, Math.sin(rad) * 17, 13, '#c9a7e8')
  }).join('') +
  c(0, 0, 10, '#ffe08a') +
  path('M0 30 L0 70 M0 48 Q18 40 26 26', 'none', ` stroke="#6f9e5f" stroke-width="5" stroke-linecap="round"`)


module.exports = {
  castle, kite, hands, desk, table, door, shroud, cross, train, plate, chessKing,
  rope, well, mirror, footprints, glove, eye, question, hive, flower
}
