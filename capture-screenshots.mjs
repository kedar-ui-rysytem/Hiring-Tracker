import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const docsDir = path.join(__dirname, 'docs');

async function captureScreenshots() {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  // Set viewport size
  await page.setViewport({ width: 1200, height: 900 });
  
  try {
    // ===== HOME PAGE =====
    console.log('Capturing Home Page...');
    
    // Home - Hero Section
    await page.goto('http://localhost:5173/', { waitUntil: 'networkidle2' });
    await page.screenshot({
      path: path.join(docsDir, '01-HomePage-Hero.png'),
      type: 'png'
    });
    console.log('✓ Captured: Home Page - Hero Section');
    
    // Home - Stats Section
    await page.evaluate(() => window.scrollBy(0, 500));
    await new Promise(r => setTimeout(r, 500));
    await page.screenshot({
      path: path.join(docsDir, '02-HomePage-Stats.png'),
      type: 'png'
    });
    console.log('✓ Captured: Home Page - Stats Section');
    
    // Home - Organization Tree
    await page.evaluate(() => window.scrollBy(0, 700));
    await new Promise(r => setTimeout(r, 500));
    await page.screenshot({
      path: path.join(docsDir, '03-HomePage-OrgTree.png'),
      type: 'png'
    });
    console.log('✓ Captured: Home Page - Organization Tree');
    
    // ===== TEAM DIRECTORY PAGE =====
    console.log('\nCapturing Team Directory Page...');
    
    // Reset page and go to team directory
    await page.goto('http://localhost:5173/team-directory', { waitUntil: 'networkidle2' });
    await page.evaluate(() => window.scrollTo(0, 0));
    
    // Team Directory - Header
    await page.screenshot({
      path: path.join(docsDir, '04-TeamDirectory-Header.png'),
      type: 'png'
    });
    console.log('✓ Captured: Team Directory - Header');
    
    // Team Directory - Data Engineering Section
    await page.evaluate(() => window.scrollBy(0, 400));
    await new Promise(r => setTimeout(r, 500));
    await page.screenshot({
      path: path.join(docsDir, '05-TeamDirectory-DataEngineering.png'),
      type: 'png'
    });
    console.log('✓ Captured: Team Directory - Data Engineering');
    
    // Team Directory - Data Analyst Section
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await new Promise(r => setTimeout(r, 500));
    await page.screenshot({
      path: path.join(docsDir, '06-TeamDirectory-DataAnalyst.png'),
      type: 'png'
    });
    console.log('✓ Captured: Team Directory - Data Analyst');
    
    console.log('\n✅ All screenshots captured successfully!');
    console.log(`📁 Saved to: ${docsDir}`);
    
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await browser.close();
  }
}

captureScreenshots();
