const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  
  const errors = [];
  const warnings = [];
  page.on('console', msg => {
    if (msg.type() === 'error') errors.push(msg.text());
    if (msg.type() === 'warning') warnings.push(msg.text());
  });
  
  await page.goto('http://localhost:5173', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  
  await page.screenshot({ path: '/tmp/portfolio-headed.png' });
  
  // Check canvas WebGL state
  const canvasInfo = await page.evaluate(() => {
    const c = document.querySelector('canvas');
    if (!c) return { found: false };
    const gl = c.getContext('webgl2') || c.getContext('webgl');
    const pixel = new Uint8Array(4);
    if (gl) {
      gl.readPixels(640, 400, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
    }
    return {
      found: true,
      width: c.width,
      height: c.height,
      hasWebGL: !!gl,
      centerPixel: Array.from(pixel),
      style: { zIndex: c.style.zIndex, position: c.style.position },
    };
  });
  
  console.log('Canvas info:', JSON.stringify(canvasInfo));
  console.log('Console errors:', errors);
  
  await browser.close();
})();
