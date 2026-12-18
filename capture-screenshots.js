import playwright from "playwright";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

(async () => {
  const browser = await playwright.chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 800 } });
  
  const docsDir = path.join(__dirname, "docs");
  if (!fs.existsSync(docsDir)) {
    fs.mkdirSync(docsDir);
  }

  // Capture Home Page
  await page.goto("http://localhost:5173/", { waitUntil: "networkidle" });
  await page.screenshot({
    path: path.join(docsDir, "01_home_page_hero.png"),
    fullPage: false,
    type: "png"
  });
  
  // Scroll and capture stats section
  await page.evaluate(() => window.scrollBy(0, 400));
  await page.waitForTimeout(500);
  await page.screenshot({
    path: path.join(docsDir, "02_home_page_stats.png"),
    fullPage: false,
    type: "png"
  });
  
  // Scroll and capture organization tree
  await page.evaluate(() => window.scrollBy(0, 600));
  await page.waitForTimeout(500);
  await page.screenshot({
    path: path.join(docsDir, "03_home_page_org_tree.png"),
    fullPage: false,
    type: "png"
  });
  
  // Capture Team Directory Page
  await page.goto("http://localhost:5173/team-directory", { waitUntil: "networkidle" });
  await page.screenshot({
    path: path.join(docsDir, "04_team_directory_header.png"),
    fullPage: false,
    type: "png"
  });
  
  // Scroll to Data Engineering section
  await page.evaluate(() => window.scrollBy(0, 400));
  await page.waitForTimeout(500);
  await page.screenshot({
    path: path.join(docsDir, "05_team_directory_data_eng.png"),
    fullPage: false,
    type: "png"
  });
  
  // Scroll to Data Analyst section
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight - 800));
  await page.waitForTimeout(500);
  await page.screenshot({
    path: path.join(docsDir, "06_team_directory_data_analyst.png"),
    fullPage: false,
    type: "png"
  });

  console.log("Screenshots captured successfully!");
  await browser.close();
})();
