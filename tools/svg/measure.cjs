// Emits an HTML page that measures every motif's bbox in Chrome, then dumps JSON.
const fs = require('fs')
const path = require('path')

const libs = {
  m: require('./motifs.cjs'),
  n: require('./motifs2.cjs'),
  p3: require('./motifs3.cjs'),
  p4: require('./motifs4.cjs'),
  p5: require('./motifs5.cjs')
}

const P = {
  h: 86, bg: '#fff', bg2: '#fff', blob: '#eee', blob2: '#eee', pl: '#ccc', p: '#999', pd: '#666',
  s: '#88a', sd: '#669', a: '#9bd', ad: '#68a', ink: '#333', cream: '#fff', paper: '#fff',
  skin: '#f6cba4', skinD: '#dfa87c', hair: '#333', sun: '#feb', leaf: '#6b9', white: '#fff'
}

const items = []
for (const [lib, L] of Object.entries(libs)) {
  for (const name of Object.keys(L)) {
    if (typeof L[name] !== 'function') continue
    const markup = L[name](P)
    items.push({ id: lib + ':' + name, markup })
  }
}

const svgWrap = (i) =>
  `<svg xmlns="http://www.w3.org/2000/svg" id="s${i}" width="600" height="600" viewBox="-300 -300 600 600" style="position:absolute;left:-9999px">${items[i].markup}</svg>`

const html = `<!doctype html><meta charset="utf-8"><body>
${items.map((_, i) => svgWrap(i)).join('\n')}
<pre id="out"></pre>
<script>
const ids = ${JSON.stringify(items.map((x) => x.id))};
const svgs = ids.map((_, i) => document.getElementById('s' + i));
const res = {};
ids.forEach((id, i) => {
  const el = svgs[i];
  // first child group carries the motif; measure the whole svg content
  let box = null;
  try { box = el.getBBox(); } catch (e) {}
  if (!box || box.width === 0 && box.height === 0) {
    // fall back: union of child bboxes
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const ch of el.children) {
      try {
        const b = ch.getBBox();
        x0 = Math.min(x0, b.x); y0 = Math.min(y0, b.y);
        x1 = Math.max(x1, b.x + b.width); y1 = Math.max(y1, b.y + b.height);
      } catch (e) {}
    }
    box = { x: x0, y: y0, width: x1 - x0, height: y1 - y0 };
  }
  res[id] = {
    x: +box.x.toFixed(1), y: +box.y.toFixed(1),
    w: +box.width.toFixed(1), h: +box.height.toFixed(1)
  };
});
document.getElementById('out').textContent = JSON.stringify(res);
</script>
</body>`

fs.writeFileSync(path.join(__dirname, 'measure.html'), html)
console.log('items', items.length)
