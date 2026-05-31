import {test, expect, Locator} from '@playwright/test';
test('OrangeHRM Bootstrap dropown', async ({page}) =>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByPlaceholder("Username").fill('Admin');
    await page.getByPlaceholder("Password").fill('admin123');
    await page.locator("button[type$='submit']").click();
    await page.getByText("PIM").click();
    const jobTitle = await page.locator('form i').nth(2).click()
    await page.waitForTimeout(4000);
    const allRoles = page.locator('.oxd-select-dropdown.--positon-bottom div');
    const count = await allRoles.count();
    expect(count).toBe(31);
    for(let i=0; i<count; i++){
        console.log(allRoles.nth(i).innerText());
    }
    // selecting one specific role
    for(let i=0; i<count; i++){
        const role = await allRoles.nth(i).innerText();
        if(role === "Financial Analyst"){
           allRoles.nth(i).click();
           break;
        }
    }
    
  await page.waitForTimeout(3000);  
})