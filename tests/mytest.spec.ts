import {test, expect, Locator, Page} from '@playwright/test';
test('Verify page title and url', async ({page}) =>{
   await page.goto('https://www.google.com/');
   await expect(page).toHaveTitle('Google');
   await expect(page).toHaveURL('https://www.google.com/');
   console.log("Title : ",await page.title())
   console.log("URL : ", page.url())
});