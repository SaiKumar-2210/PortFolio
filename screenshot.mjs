import puppeteer from 'puppeteer';

const sites = [
  { url: 'https://crafthost.saikumar.co.in', output: 'assets/crafthost.png' },
  { url: 'https://nexura-rho.vercel.app/', output: 'assets/nexura.png' },
];

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  for (const site of sites) {
    console.log(`Capturing ${site.url}...`);
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900 });
    try {
      await page.goto(site.url, { waitUntil: 'networkidle2', timeout: 30000 });
      // Wait a bit for animations/rendering
      await new Promise((r) => setTimeout(r, 2000));
      await page.screenshot({ path: site.output, type: 'png' });
      console.log(`  ✓ Saved ${site.output}`);
    } catch (err) {
      console.error(`  ✗ Failed: ${err.message}`);
    }
    await page.close();
  }

  await browser.close();
  console.log('Done!');
})();
