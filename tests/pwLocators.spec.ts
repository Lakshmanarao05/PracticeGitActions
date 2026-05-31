import {test, expect, Locator} from '@playwright/test';
test('Verify page logo', async ({page})=>{
    await page.goto('https://demo.nopcommerce.com/');
    const logo:Locator = page.getByAltText('nopCommerce demo store');
    await expect(logo).toBeVisible();
})
test('Verify page text', async ({page})=>{
    await page.goto('https://demo.nopcommerce.com/');
    const logo:Locator = page.getByText("Electronics");
    await expect(logo).toBeVisible();
})
test('Verify register link', async ({page})=>{
    await page.goto('https://demo.nopcommerce.com/');
    await page.getByRole("link", {name : "Register"}).click();
    await expect(page.getByRole("heading", {name : "Register"})).toBeVisible();//we can also use getByText()
})
test('Verify register form fields', async ({page})=>{
    await page.goto('https://demo.nopcommerce.com/');
    await page.getByLabel("First name:").fill('Lakshmana');
    await page.getByLabel('Last name:').fill("Rao");
    await page.getByLabel('Email:').fill('abc@gmail.com');

    
})
test('Verify register form fiel', async ({page})=>{
    await page.goto('https://demo.nopcommerce.com/');
    await page.getByLabel("First name:").fill('Lakshmana');
    await page.getByLabel('Last name:').fill("Rao");
    await page.getByLabel('Email:').fill('abc@gmail.com');
  
})

test('Verify search box for placeholder', async ({page})=>{
    await page.goto('https://demo.nopcommerce.com/');
    await page.getByPlaceholder('Search store').fill('Apple MacBook Pro');
    
  
})