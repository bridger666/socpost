const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
  console.log('Launching browser...');
  const browser = await puppeteer.launch({
    headless: "new",
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1080, height: 1350 });
  
  if (!fs.existsSync('frames')) {
    fs.mkdirSync('frames');
  } else {
    fs.rmSync('frames', { recursive: true, force: true });
    fs.mkdirSync('frames');
  }

  console.log('Loading page http://localhost:8090/ ...');
  await page.goto('http://localhost:8090/', { waitUntil: 'networkidle2' });

  console.log('Started capturing frames...');
  
  // 600 frames at ~25fps = ~24 seconds of animation
  const totalFrames = 650;
  for (let i = 1; i <= totalFrames; i++) {
    await page.screenshot({ 
      path: `frames/frame_${i.toString().padStart(4, '0')}.jpg`,
      type: 'jpeg',
      quality: 100,
      clip: { x: 0, y: 0, width: 1080, height: 1350 }
    });
    
    if (i % 50 === 0) {
      console.log(`Captured ${i}/${totalFrames} frames...`);
    }
  }
  
  console.log('Finished capturing! Closing browser.');
  await browser.close();
})();
