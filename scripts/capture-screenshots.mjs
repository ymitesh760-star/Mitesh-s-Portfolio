// =====================================================================
// Capture Real Live Screenshots (Playwright)
// Usage:
//   npm install -D playwright
//   npx playwright install chromium
//   node scripts/capture-screenshots.mjs
//
// Captures:
//   - public/og-preview.jpg (1200x630 hero after intro completes)
//   - public/assets/work/docuflow.jpg (960x600)
//   - public/assets/work/sms-shield.jpg (960x600)
//   - public/assets/work/vox-ai.jpg (960x600)
//   - public/assets/work/djmiteshhh.jpg (960x600)
// =====================================================================

import { chromium } from 'playwright';
import { execSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const WORK_DIR = resolve('public/assets/work');
mkdirSync(WORK_DIR, { recursive: true });

const PROJECTS = [
  { name: 'docuflow.jpg', url: 'https://docu-flow-five.vercel.app' },
  { name: 'sms-shield.jpg', url: 'https://intelligent-sms-shield.streamlit.app/' },
  { name: 'vox-ai.jpg', url: 'https://vox-ai-olive.vercel.app/' },
  { name: 'djmiteshhh.jpg', url: 'https://djmiteshhh-75.vercel.app/' },
  { name: 'stylenest.jpg', url: 'https://www.stylenest.lifestyle/' },
];

async function captureSites() {
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  for (const project of PROJECTS) {
    console.log(`Capturing ${project.name} from ${project.url} ...`);
    await page.goto(project.url, { waitUntil: 'networkidle', timeout: 45000 }).catch(() => {});
    await page.waitForTimeout(5000);
    const outPath = resolve(WORK_DIR, project.name);
    await page.screenshot({ path: outPath, type: 'jpeg', quality: 88 });
    try {
      execSync(`sips -z 600 960 "${outPath}" --out "${outPath}"`, { stdio: 'ignore' });
    } catch {
      console.log(`  (saved at 1440x900; install sips/sharp to resize to 960x600)`);
    }
    console.log(`  Saved -> ${outPath}`);
  }

  // Capture local OG preview (1200x630) if dev server is running on :5173
  const ogContext = await browser.newContext({ viewport: { width: 1200, height: 630 } });
  const ogPage = await ogContext.newPage();
  const localUrl = process.env.OG_URL || 'https://mitesh-s-portfolio-ebon.vercel.app/';
  console.log(`Capturing og-preview.jpg from ${localUrl} ...`);
  await ogPage.goto(localUrl, { waitUntil: 'networkidle', timeout: 45000 }).catch(() => {});
  await ogPage.waitForTimeout(9000); // wait for 8s hero intro calligraphy to finish
  const ogOut = resolve('public/og-preview.jpg');
  await ogPage.screenshot({ path: ogOut, type: 'jpeg', quality: 90 });
  console.log(`  Saved -> ${ogOut}`);

  await browser.close();
}

captureSites().catch((err) => {
  console.error(err);
  process.exit(1);
});
