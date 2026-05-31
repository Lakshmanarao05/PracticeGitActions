import {test, expect, Locator} from '@playwright/test';
test('sorting of list elements', async ({page}) =>{
await page.goto('https://testautomationpractice.blogspot.com/');
/* const allAnimals:string[] = await page.locator('#animals option').allInnerTexts();
const originalList : string[] = [...allAnimals];
const sortedList : string[] = [...allAnimals].sort();
expect(originalList).toEqual(sortedList); */
const allcolors : string[] = await page.locator('#colors option').allInnerTexts();
const uniqueList : Set<string> = new Set<string>();
const duplicateList : string[] = [];
for(const colors of allcolors){
    if(uniqueList.has(colors)){
        duplicateList.push(colors);
    }else{
        uniqueList.add(colors);
    }
}
//expect(duplicateList.length).toBe(0)
if(duplicateList.length >0){
    console.log("Colors list has following duplicates elements : ", duplicateList)
}
else{
    console.log("Colors list has no duplicate elements : ", uniqueList);
}
});