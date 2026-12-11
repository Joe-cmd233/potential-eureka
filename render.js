// Renderiza os 1350 quadros (30 fps x 45 s) em frames/frame0000.png ... frame1349.png
// Uso: npm run render   |   npm run mp4 (precisa do ffmpeg no PATH)
const fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');
const puppeteer = require('puppeteer');
const FPS = 30, TOTAL = 1350, out = path.join(__dirname, 'frames');
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(__dirname, 'public', 'index.html'));
  await page.addStyleTag({ content: '#ui{display:none!important}body{margin:0;display:block}#v{height:1920px!important;width:1080px!important;margin:0!important;border-radius:0!important;box-shadow:none!important}' });
  const el = await page.$('#v');
  for (let n = 0; n < TOTAL; n++) {
    await page.evaluate(t => renderAt(t), n / FPS);
    await el.screenshot({ path: path.join(out, 'frame' + String(n).padStart(4, '0') + '.png') });
    if (n % 50 === 0) console.log('quadro', n, '/', TOTAL);
  }
  await browser.close();
  if (process.argv.includes('--mp4')) {
    const r = spawnSync('ffmpeg', ['-y', '-framerate', String(FPS), '-i', path.join(out, 'frame%04d.png'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', path.join(__dirname, 'poesia-sem-frescura-ep01.mp4')], { stdio: 'inherit' });
    if (r.status !== 0) console.error('ffmpeg não encontrado ou falhou; os PNGs estão em frames/.');
  }
  console.log('Pronto.');
})();
