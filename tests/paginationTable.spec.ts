import {test, expect, Locator} from '@playwright/test';
test('read data from the table pages', async ({page}) =>{
    await page.goto('https://datatables.net/examples/basic_init/zero_configuration.html');

    let hasmorepages = true;
    while(hasmorepages){
        const rows:Locator[] = await page.locator('#example tbody tr').all();
        for(let row of rows){
            console.log(await row.innerText());
        }
        await page.waitForTimeout(3000);
        //button[aria-controls="example"]:nth-child(9)
        //button[aria-controls="example"]:has-text('›')
        //button[aria-label='Next']
        const nextButton:Locator = page.locator("button[aria-label='Next']")
        const isDisabled = await nextButton.getAttribute('class') //dt-paging-button disabled next
        if(isDisabled?.includes('disabled')){
            hasmorepages = false;
            
        }
        else{
            await nextButton.click();
            }

    }
} );
test('Verify no of entries per page', async ({page})=>{
    await page.goto('https://datatables.net/examples/basic_init/zero_configuration.html');
    page.locator('#dt-length-0').selectOption('50');
    await page.waitForTimeout(3000);
    const rows:Locator[] = await page.locator('#example tbody tr').all();
        for(let row of rows){
            console.log(await row.innerText());
        }
    expect(rows).toHaveLength(50);

});
test.only('Verify searched entry is present among all entries', async ({page})=>{
    await page.goto('https://datatables.net/examples/basic_init/zero_configuration.html');
    
    await page.locator("#dt-search-0").fill('Tokyo');
    await page.waitForTimeout(3000);
    const rows:Locator[] = await page.locator('#example tbody tr').all();
    let count:string[] = [];
    for(const row of rows){
        let office = await row.locator('td').nth(2).innerText();
        if(office == 'Tokyo'){
            let value = await row.innerText();
            console.log(value);
            count.push(value);
        }
    }
    expect(count.length).toBe(5)
     

});