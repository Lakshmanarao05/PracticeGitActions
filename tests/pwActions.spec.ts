import {test, expect, Locator} from '@playwright/test';
//text input/input box/text box

test('text input actions', async ({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/');
const textBox:Locator = page.locator('input#name')
await expect(textBox).toBeVisible();
await expect(textBox).toBeEnabled();
const maxLength : string | null = await textBox.getAttribute('maxlength');
expect(maxLength).toBe('15');
await textBox.fill("Lakshmana");
const enteredValue:string = await textBox.inputValue();
console.log("Text Content : ",enteredValue);
expect(enteredValue).toBe("Lakshmana");
});

//Radio button
test('radio button action', async ({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/');
const maleButton : Locator = page.locator('input#male')
await expect(maleButton).toBeVisible();
await expect(maleButton).toBeEnabled();
const isSelected : boolean = await maleButton.isChecked()
expect(isSelected).toBeFalsy();
expect(isSelected).toBe(false);
await maleButton.check();
expect(await maleButton.isChecked()).toBe(true);
//await expect(maleButton).toBeChecked();
//await maleButton.uncheck();
await page.waitForTimeout(3000);
});
//checkbox
test.only('checkbox action', async ({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/');
/* const sundayCheckbox:Locator = page.getByLabel('Sunday');
await sundayCheckbox.check();
await expect(sundayCheckbox).toBeChecked(); */
const days:string[] =['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
/*for(let day of days){
    const locator:Locator = page.getByLabel(day);
    await locator.check()
    await expect(locator).toBeChecked();

}
for(let day of days.slice(-3)){
    await page.getByLabel(day).uncheck();


}
for(let day of days){
    let ischecked:boolean = await page.getByLabel(day).isChecked();
    if(ischecked === true){
        await page.getByLabel(day).uncheck();
    }else{
        await page.getByLabel(day).check();
    }

}

 */
const checkboxLocator : Locator[]= await page.locator(".form-group div input[type='checkbox']").all();
/* for(const checkbox of checkboxLocator){
    await checkbox.check();
    await expect(checkbox).toBeChecked();
}
for(const checkbox of checkboxLocator.slice(-3)){
    await checkbox.uncheck();
    await expect(checkbox).not.toBeChecked();
}
for(const checkbox of checkboxLocator){
    const checkBoxSelected : boolean = await checkbox.isChecked()
    if(checkBoxSelected === true){
        await checkbox.uncheck();
        await expect(checkbox).not.toBeChecked();
    }
    else{
        await checkbox.check();
        await expect(checkbox).toBeChecked();
    }
} */
/* const indexes : number[] = [1,3,6];
for(const i of indexes){
    await checkboxLocator[i].check();
    await expect(checkboxLocator[i]).toBeChecked();
} */
//select the check box based on the label
const weekName : string = "Friday";
for(const weekDay of days)
    if(weekDay.toLowerCase() === weekName.toLowerCase()){
        const locator:Locator = page.getByLabel(weekDay);
        await locator.check();
        await expect(locator).toBeChecked();
    }
await page.waitForTimeout(5000);
});

