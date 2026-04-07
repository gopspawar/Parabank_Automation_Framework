import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ExcelDataHandler, LoginTestData } from '../utils/ExcelDataHandler';

const dataHandler = new ExcelDataHandler();
const loginTestData = dataHandler.readLoginTestData();

loginTestData.forEach((loginData, index) => {
  test(`Login Test - ${loginData.testDescription || `${loginData.username} login`}`, async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto('https://parabank.parasoft.com/parabank');

    console.log(`Test ${index + 1}: Testing login with username: ${loginData.username}`);

    await loginPage.login(loginData.username, loginData.password);

    // Wait for page to respond
    await page.waitForTimeout(2000);

    if (loginData.expectedResult === 'success') {
      // Check for successful login - should redirect to overview or show logged in state
      await expect(page).toHaveURL(/overview|index/);
      console.log(`✅ Expected success: Login successful for ${loginData.username}`);
    } else if (loginData.expectedResult === 'failure') {
      // Check for login failure - should stay on login page or show error
      await expect(page).toHaveURL(/index\.htm/);

      // Check for error message
      const errorMessages = page.locator('.error, .errors, [class*="error"]');
      const errorCount = await errorMessages.count();

      if (errorCount > 0) {
        const errorText = await errorMessages.first().textContent();
        console.log(`✅ Expected failure: Login failed with error: ${errorText}`);
        expect(errorText).toBeTruthy();
      } else {
        // If no explicit error message, check that we're still on login page
        const loginFormVisible = await page.locator('input[name="username"]').isVisible();
        expect(loginFormVisible).toBe(true);
        console.log(`✅ Expected failure: Login failed, still on login page`);
      }
    }
  });
});