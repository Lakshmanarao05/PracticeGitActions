import {test, expect} from '@playwright/test'
test('Verify relative locators', async ({page}) =>{
    await page.goto('https://demowebshop.tricentis.com/');
    await page.locator('input#small-searchterms').fill('MacBook Pro');
    await page.locator('input.search-box-text.ui-autocomplete-input').fill('Laptop');
    await page.locator("input[name='q']").fill('T-shirts');
    await page.locator("input.search-box-text.ui-autocomplete-input[autocomplete='off']").fill('Baby shoes')
    await page.locator("input[id^='small']").fill('Mobiles');
    await page.locator("input[value$='store']").fill('laptop charger');
    await page.locator("input[class*='box-text']").fill('Mobile charger');

})