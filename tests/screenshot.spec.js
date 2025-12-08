const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

test('basic test', async ({ page }) => {
  await page.goto('http://localhost:8080');
  const screenshotPath = path.join(__dirname, '..', 'verification.png');
  await page.screenshot({ path: screenshotPath });
  console.log(`Screenshot saved to: ${screenshotPath}`);
  // Check if the file exists
  if (fs.existsSync(screenshotPath)) {
    console.log('Screenshot file exists.');
  } else {
    console.log('Screenshot file does not exist.');
  }
});
