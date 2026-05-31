import {test, expect, Locator} from '@playwright/test';
test('Single dropdown value selection', async ({page}) =>{
   await page.goto('https://testautomationpractice.blogspot.com/'); 
   //select option from the drop down(4 ways)
   //await page.locator("#country").selectOption('India') //visible text
    //await page.locator("#country").selectOption({value:'uk'});// by using value attribute must be present
    //await page.locator('#country').selectOption({label:'Germany'}); //by using label attribute
    //await page.locator('#country').selectOption({index:6}); //by using index
    
    //checks the no of options in the dropdown
    const dropdownOptions:Locator = page.locator('#country option');
    await expect(dropdownOptions).toHaveCount(10)
    expect(await dropdownOptions.count()).toBe(10);
    //check an option is present are not
    const countryName : string[] = await dropdownOptions.allTextContents();
    const nameOfCountry = countryName.map((names) => names.trim());
    expect(nameOfCountry).toContain('Japan');
    await page.waitForTimeout(3000);
});