import { test, expect } from '@playwright/test';
import { loginData } from '../testData/logInData';
import { LogInPage } from '../pageObject/logInPage';

test.describe('Login Tests', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LogInPage(page);



    await page.goto('/', { waitUntil: 'domcontentloaded' });
   // await page.pause();
  });

  test('Valid Login Test', async () => {
    await loginPage.acceptCookies();
    await loginPage.clickLoginButton();
    await loginPage.validLogin();
  });

  test('Invalid Email Test', async () => {
    await loginPage.acceptCookies();
    await loginPage.clickLoginButton();
    await loginPage.invalidEmail();
  });

  test('Invalid Password Test', async () => {
    await loginPage.acceptCookies();
    await loginPage.clickLoginButton();
    await loginPage.invalidPassword();
  });
});

  
