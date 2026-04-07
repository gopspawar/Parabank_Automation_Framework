# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests\login.spec.ts >> Login Test - Random non-existent credentials
- Location: tests\login.spec.ts:9:7

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /index\.htm/
Received string:  "https://parabank.parasoft.com/parabank/login.htm"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    9 × unexpected value "https://parabank.parasoft.com/parabank/login.htm"

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - link:
        - /url: admin.htm
        - img [ref=e4] [cursor=pointer]
      - link "ParaBank":
        - /url: index.htm
        - img "ParaBank" [ref=e5] [cursor=pointer]
      - paragraph [ref=e6]: Experience the difference
    - generic [ref=e7]:
      - list [ref=e8]:
        - listitem [ref=e9]: Solutions
        - listitem [ref=e10]:
          - link "About Us" [ref=e11] [cursor=pointer]:
            - /url: about.htm
        - listitem [ref=e12]:
          - link "Services" [ref=e13] [cursor=pointer]:
            - /url: services.htm
        - listitem [ref=e14]:
          - link "Products" [ref=e15] [cursor=pointer]:
            - /url: http://www.parasoft.com/jsp/products.jsp
        - listitem [ref=e16]:
          - link "Locations" [ref=e17] [cursor=pointer]:
            - /url: http://www.parasoft.com/jsp/pr/contacts.jsp
        - listitem [ref=e18]:
          - link "Admin Page" [ref=e19] [cursor=pointer]:
            - /url: admin.htm
      - list [ref=e20]:
        - listitem [ref=e21]:
          - link "home" [ref=e22] [cursor=pointer]:
            - /url: index.htm
        - listitem [ref=e23]:
          - link "about" [ref=e24] [cursor=pointer]:
            - /url: about.htm
        - listitem [ref=e25]:
          - link "contact" [ref=e26] [cursor=pointer]:
            - /url: contact.htm
    - generic [ref=e27]:
      - generic [ref=e28]:
        - heading "Customer Login" [level=2] [ref=e29]
        - generic [ref=e30]:
          - generic [ref=e31]:
            - paragraph [ref=e32]: Username
            - textbox [active] [ref=e34]
            - paragraph [ref=e35]: Password
            - textbox [ref=e37]
            - button "Log In" [ref=e39] [cursor=pointer]
          - paragraph [ref=e40]:
            - link "Forgot login info?" [ref=e41] [cursor=pointer]:
              - /url: lookup.htm
          - paragraph [ref=e42]:
            - link "Register" [ref=e43] [cursor=pointer]:
              - /url: register.htm
      - generic [ref=e44]:
        - heading "Error!" [level=1] [ref=e45]
        - paragraph [ref=e46]: The username and password could not be verified.
  - generic [ref=e48]:
    - list [ref=e49]:
      - listitem [ref=e50]:
        - link "Home" [ref=e51] [cursor=pointer]:
          - /url: index.htm
        - text: "|"
      - listitem [ref=e52]:
        - link "About Us" [ref=e53] [cursor=pointer]:
          - /url: about.htm
        - text: "|"
      - listitem [ref=e54]:
        - link "Services" [ref=e55] [cursor=pointer]:
          - /url: services.htm
        - text: "|"
      - listitem [ref=e56]:
        - link "Products" [ref=e57] [cursor=pointer]:
          - /url: http://www.parasoft.com/jsp/products.jsp
        - text: "|"
      - listitem [ref=e58]:
        - link "Locations" [ref=e59] [cursor=pointer]:
          - /url: http://www.parasoft.com/jsp/pr/contacts.jsp
        - text: "|"
      - listitem [ref=e60]:
        - link "Forum" [ref=e61] [cursor=pointer]:
          - /url: http://forums.parasoft.com/
        - text: "|"
      - listitem [ref=e62]:
        - link "Site Map" [ref=e63] [cursor=pointer]:
          - /url: sitemap.htm
        - text: "|"
      - listitem [ref=e64]:
        - link "Contact Us" [ref=e65] [cursor=pointer]:
          - /url: contact.htm
    - paragraph [ref=e66]: © Parasoft. All rights reserved.
    - list [ref=e67]:
      - listitem [ref=e68]: "Visit us at:"
      - listitem [ref=e69]:
        - link "www.parasoft.com" [ref=e70] [cursor=pointer]:
          - /url: http://www.parasoft.com/
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import { LoginPage } from '../pages/LoginPage';
  3  | import { ExcelDataHandler, LoginTestData } from '../utils/ExcelDataHandler';
  4  | 
  5  | const dataHandler = new ExcelDataHandler();
  6  | const loginTestData = dataHandler.readLoginTestData();
  7  | 
  8  | loginTestData.forEach((loginData, index) => {
  9  |   test(`Login Test - ${loginData.testDescription || `${loginData.username} login`}`, async ({ page }) => {
  10 |     const loginPage = new LoginPage(page);
  11 |     await loginPage.goto('https://parabank.parasoft.com/parabank');
  12 | 
  13 |     console.log(`Test ${index + 1}: Testing login with username: ${loginData.username}`);
  14 | 
  15 |     await loginPage.login(loginData.username, loginData.password);
  16 | 
  17 |     // Wait for page to respond
  18 |     await page.waitForTimeout(2000);
  19 | 
  20 |     if (loginData.expectedResult === 'success') {
  21 |       // Check for successful login - should redirect to overview or show logged in state
  22 |       await expect(page).toHaveURL(/overview|index/);
  23 |       console.log(`✅ Expected success: Login successful for ${loginData.username}`);
  24 |     } else if (loginData.expectedResult === 'failure') {
  25 |       // Check for login failure - should stay on login page or show error
> 26 |       await expect(page).toHaveURL(/index\.htm/);
     |                          ^ Error: expect(page).toHaveURL(expected) failed
  27 | 
  28 |       // Check for error message
  29 |       const errorMessages = page.locator('.error, .errors, [class*="error"]');
  30 |       const errorCount = await errorMessages.count();
  31 | 
  32 |       if (errorCount > 0) {
  33 |         const errorText = await errorMessages.first().textContent();
  34 |         console.log(`✅ Expected failure: Login failed with error: ${errorText}`);
  35 |         expect(errorText).toBeTruthy();
  36 |       } else {
  37 |         // If no explicit error message, check that we're still on login page
  38 |         const loginFormVisible = await page.locator('input[name="username"]').isVisible();
  39 |         expect(loginFormVisible).toBe(true);
  40 |         console.log(`✅ Expected failure: Login failed, still on login page`);
  41 |       }
  42 |     }
  43 |   });
  44 | });
```