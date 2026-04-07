import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage';
import { ExcelDataHandler, RegisterTestData } from '../utils/ExcelDataHandler';

const dataHandler = new ExcelDataHandler();
const testData = dataHandler.readTestData();

testData.forEach((userData, index) => {
  test(`Valid Register Test - ${userData.firstName} ${userData.lastName}`, async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await registerPage.goto('https://parabank.parasoft.com/parabank/register.htm');

    // Generate unique username and SSN for this test run
    const uniqueUserData = dataHandler.generateUniqueUsername(userData, index);

    console.log(`Test ${index + 1}: Using data for ${userData.firstName} ${userData.lastName}`);
    console.log(`Generated username: ${uniqueUserData.username}`);
    console.log(`Generated SSN: ${uniqueUserData.ssn}`);

    await registerPage.register(uniqueUserData);

    // Wait for page to update after registration
    await page.waitForTimeout(2000);

    // Check if there are any error messages - try multiple selectors
    const errorSelectors = [
      '.error',
      '.errors',
      '[class*="error"]',
      '.alert',
      '.message',
      'span.error',
      'div.error',
      'p.error'
    ];

    let errorText = null;
    for (const selector of errorSelectors) {
      const errorElement = page.locator(selector);
      if (await errorElement.count() > 0) {
        errorText = await errorElement.first().textContent();
        if (errorText && errorText.trim()) {
          break;
        }
      }
    }

    // Also check for any text that contains "already exists" or "error"
    if (!errorText) {
      const pageText = await page.textContent('body');
      if (pageText && pageText.includes('already exists')) {
        errorText = 'This username already exists.';
      } else if (pageText && pageText.includes('error')) {
        errorText = 'Some error occurred';
      }
    }

    if (errorText) {
      console.log(`Registration failed with error: ${errorText}`);
      // If there are errors, fail the test with the error message
      expect(errorText).toBeFalsy();
    } else {
      // After registration, should show success message
      await expect(page.locator('text=Your account was created successfully')).toBeVisible();
    }
  });
});