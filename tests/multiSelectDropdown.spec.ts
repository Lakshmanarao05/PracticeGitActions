import {test, expect, Locator} from '@playwright/test';

test('multi select drop down', async ({page}) =>{
await page.goto('https://testautomationpractice.blogspot.com/');
//await page.locator("#colors").selectOption(['Red', 'Blue', 'Green']); //using visible text
//await page.locator('#colors').selectOption(['red', 'white','green']); // using value attribute
//await page.locator('#colors').selectOption([{label:'Yellow'}, {label:'White'}]); // using label
//await page.locator('#colors').selectOption([{index:1}, {index:4}]);//using index of the element
//check the number of options in the drop down
const NumberOfColors :Locator = page.locator('#colors option');
/*await expect(NumberOfColors).toHaveCount(7);
expect(await NumberOfColors.count()).toBe(7) */
//to cheeck option present in the dropdown
const allColors : string[] = (await NumberOfColors.allTextContents()).map((index) => index.trim());
expect(allColors).toContain('Red')//check if array contain 'Red'
await page.waitForTimeout(4000);
});