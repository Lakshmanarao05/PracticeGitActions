import {test, expect, Locator} from '@playwright/test';
test("Verify auto suggest options", async ({page}) =>{
await page.goto('https://www.amazon.in/');
await page.locator("#twotabsearchtextbox").fill('smart');
await page.waitForTimeout(4000);
/* const allSuggestOption:string[] = await page.locator("div[role='row']").allInnerTexts();
expect(allSuggestOption.length).toBe(10);
console.log(allSuggestOption); */
const allSuggestOption:Locator = page.locator("div[role='row']")
const count = await allSuggestOption.count();
expect(count).toBe(10);
//printing specific suggested option
console.log("5th suggested option : ", await allSuggestOption.nth(5).innerText())
console.log("First suggested option : ",await allSuggestOption.first().innerText());
console.log("Last suggested option : ", await allSuggestOption.last().innerText());
//printing all suggested options
for(let i=0; i<count; i++){
    const option =await allSuggestOption.nth(i).innerText();
    console.log(option);
}
//await allSuggestOption.nth(5).click()
for(let i=0; i<count; i++){
    const option =await allSuggestOption.nth(i).innerText();
    if(option == "smart watch for boys 9-12"){
       await allSuggestOption.nth(i).click();
       break;
    }
}
await page.waitForTimeout(3000);

});