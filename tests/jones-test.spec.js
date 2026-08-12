const { test, expect } = require('@playwright/test');

test('Jones automation exercise', async ({ page }) => {
  // 1. Navigate to the website
  await page.goto('https://test.netlify.app/');
  await page.waitForTimeout(1000);

  // 2. Fill the form fields
  await page.fill('input[name="name"]', 'Evyatar Hen');
  await page.fill('input[name="email"]', 'evyatar037@gmail.com');
  await page.fill('input[name="phone"]', '0501234567');
  await page.fill('input[name="company"]', 'Test Company');
  await page.fill('input[name="website"]', 'https://example.com');
  await page.waitForTimeout(1000);

  // 3. Select the number of employees using the exact ID from the HTML
  await page.selectOption('#employees', '51-500');
  await page.waitForTimeout(1000);

  // 4. Take a screenshot before submitting
  await page.screenshot({ path: 'before-submit.png' });

  // 5. Click the submit button
  await page.click('button:has-text("Request a call back"), input[value*="Request a call back"]');
  
  // 6. Finish
  await page.waitForLoadState('networkidle');
  console.log('Test completed successfully!');
});
