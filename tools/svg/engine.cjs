const W = 400
const H = 300

const place = (markup, x, y, s = 1, extra = '') =>
  `<g transform="translate(${x} ${y}) scale(${s})"${extra}>${markup}</g>`

function background(p, opts = {}) {
  const sunX = opts.sunX ?? 318
  const sunY = opts.sunY ?? 54
  const sunR = opts.sunR ?? 108
  const orbX = opts.orbX ?? 52
  const orbY = opts.orbY ?? 78
  const orbR = opts.orbR ?? 54
  const groundY = opts.groundY ?? GROUND
  return (
    `<rect width="${W}" height="${H}" fill="${p.bg}"/>` +
    `<circle cx="${sunX}" cy="${sunY}" r="${sunR}" fill="${p.blob}"/>` +
    `<circle cx="${orbX}" cy="${orbY}" r="${orbR}" fill="${p.blob2}" opacity=".75"/>` +
    `<path d="M0 ${groundY - 26} Q110 ${groundY - 44} 200 ${groundY - 28} Q300 ${groundY - 12} 400 ${groundY - 30} L400 ${H} L0 ${H} Z" fill="${p.pl}" opacity=".45"/>` +
    `<path d="M0 ${groundY + 4} Q140 ${groundY - 14} 260 ${groundY + 2} Q340 ${groundY + 12} 400 ${groundY - 2} L400 ${H} L0 ${H} Z" fill="${p.p}" opacity=".28"/>` +
    (opts.noDots ? '' : `<circle cx="86" cy="196" r="3.2" fill="${p.p}" opacity=".5"/><circle cx="330" cy="212" r="2.6" fill="${p.p}" opacity=".45"/><circle cx="352" cy="120" r="2.2" fill="${p.p}" opacity=".4"/><circle cx="40" cy="146" r="2.4" fill="${p.p}" opacity=".35"/>`)
  )
}

const GROUND = 250

function scene(p, parts) {
  const { hero, left, right, back, front, deco, bg, heroH, sideH } = parts
  const put = (slot, dx, targetH) => {
    if (!slot) return ''
    const s = slot.s ?? slot.h ?? (typeof slot.m.h === 'number' ? targetH / slot.m.h : 1)
    return place(slot.m(p), slot.x ?? dx, slot.y ?? GROUND, s)
  }
  let out = background(p, bg || {})
  if (back) out += back(p)
  out += put(left, 74, sideH ?? 96)
  if (left && right) out += put(right, 326, sideH ?? 96)
  else if (right) out += put(right, 300, sideH ?? 96)
  out += put(hero, 200, heroH ?? 168)
  if (front) out += front(p)
  if (deco) out += deco
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" fill="none">\n  ` +
    out +
    '\n</svg>\n'
  )
}

const svgBox = (inner) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" fill="none">\n  ${inner}\n</svg>\n`

module.exports = { scene, svgBox, background, place, W, H }
