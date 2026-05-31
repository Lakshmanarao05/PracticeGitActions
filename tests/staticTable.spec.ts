import {test, expect, Locator} from "@playwright/test";
test('static web table', async ({page}) =>{
   await page.goto('https://testautomationpractice.blogspot.com/');
   const rows:Locator[]=await page.locator('table[name="BookTable"] tbody tr').all();
   //print the book name where author name is mukesh
  /*  let bookNames:string[] = [];
   for(let row of rows.slice(1)){
    const cells:string[] = await row.locator('td').allInnerTexts(); 
    if(cells[1] === "Mukesh"){
        bookNames.push(cells[0]);
        console.log(`${cells[1]} \t ${cells[0]}`)
    }
   }
   //expect(bookNames.length).toBe(2);
   expect(bookNames).toHaveLength(2); */

   //calculate total price of all books
   let sum:number=0;
   for(let row of rows.slice(1)){
    const cells:string[] = await row.locator('td').allInnerTexts();
    sum = sum + parseInt(cells[3]); // sum = sum + Number(cells[3]); 
   }
   console.log('Sum of all book price :', sum);
   expect(sum).toBe(7100);
})