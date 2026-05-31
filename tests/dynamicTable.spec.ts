import {test, expect, Locator} from '@playwright/test';
test('Verify dynamic table', async ({page}) => {
await page.goto('https://practice.expandtesting.com/dynamic-table');
const table:Locator = page.locator("table.table tbody")
await expect(table).toBeVisible();
// select all the rows , then find the number of rows
const rows:Locator[] = await table.locator('tr').all();
expect(rows).toHaveLength(4);
console.log("Number of rows in a table : ",rows.length);

// for chrome process get the value of CPU load
let cpuLoad : string = '';
for(const row of rows){
    const processName:string = await row.locator('td').nth(0).innerText();
    if(processName === "Chrome"){
        //cpuLoad = await row.locator('td:has-text("%")').innerText();// css syntax
         cpuLoad = await row.locator('td', {hasText:'%'}).innerText();//playwright syntax
         console.log("CPU Load value for chrome browser : ", cpuLoad);
         break;
    }
}
expect(cpuLoad).toContain('%');
//Compare it with value in the yellow label.
const chromeCPU:string = await page.locator('#chrome-cpu').innerText();
console.log(chromeCPU);
expect(chromeCPU).toContain(cpuLoad);


});