const HUES = [38, 62, 86, 110, 134, 158, 182, 206, 230, 254, 278, 302, 326, 350, 14]

const hsl = (h, s, l) => `hsl(${(((h % 360) + 360) % 360).toFixed(0)},${s}%,${l}%)`

function palette(level) {
  const h = HUES[(level - 1) % HUES.length]
  return {
    h,
    bg: hsl(h, 55, 93),
    bg2: hsl(h, 50, 88),
    blob: hsl(h, 52, 86),
    blob2: hsl(h + 24, 50, 84),
    p: hsl(h, 52, 55),
    pd: hsl(h, 46, 40),
    pl: hsl(h, 58, 70),
    s: hsl(h + 150, 46, 60),
    sd: hsl(h + 150, 42, 45),
    a: hsl(h + 150, 50, 62),
    ad: hsl(h + 150, 44, 47),
    ink: hsl(h, 25, 25),
    cream: hsl(h, 60, 96),
    paper: hsl(h, 45, 99),
    skin: '#f6cba4',
    skinD: '#dfa87c',
    hair: '#3b3235',
    sun: hsl(h + 42, 80, 64),
    leaf: hsl(h + 96, 44, 48),
    white: '#ffffff'
  }
}

module.exports = { palette, hsl, HUES }
