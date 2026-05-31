import {test, expect, Locator} from '@playwright/test';
test("Verify text of non interactive elements", async ({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/');
await expect(page.getByText('Upload Files')).toBeVisible();
await expect.soft(page.getByText('Upload Single File')).toBeVisible();
await expect(page.getByText('Upload Single File')).toHaveText('Upload Single File');
});