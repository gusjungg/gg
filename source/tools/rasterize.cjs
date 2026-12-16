// node rasterize.cjs in.svg out.png scale  -> transparent PNG of the whole SVG
const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const [inp, out, scale] = process.argv.slice(2);
  const svg = fs.readFileSync(inp, 'utf8');
  const m = svg.match(/width="([\d.]+)(?:pt)?" height="([\d.]+)(?:pt)?"/);
  const w = Math.round(+m[1]), h = Math.round(+m[2]);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: +scale });
  await p.setContent(`<html><body style="margin:0;background:transparent">${svg.replace(/<\?xml[^>]*>/,'')}</body></html>`);
  await p.screenshot({ path: out, omitBackground: true, clip: { x: 0, y: 0, width: w, height: h } });
  await b.close();
})();
