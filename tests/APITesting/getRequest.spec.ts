import {test, expect, request} from '@playwright/test';

let reqContext1:any;
test.beforeAll('Before all the test', async ()=>{
    reqContext1 = await request.newContext({
        baseURL : 'https://restful-booker.herokuapp.com',
        extraHTTPHeaders:{
            Accept:'application/json'
        }
    })
})

test('Get response using approach1', async ({request})=>{
    const response1 =await request.get('https://restful-booker.herokuapp.com/booking', {
        headers:{
            Accept:'application/json'
        }
    });
    console.log("Response using approach1 : ", await response1.json())
    await expect(response1).toBeOK()
});

test('Get response using approach2', async ()=>{
    const reqContext = await request.newContext(
        {baseURL:"https://restful-booker.herokuapp.com",
        extraHTTPHeaders:{
            Accept:'application/json'
        }
        });
    const response1 =await reqContext.get('/booking');
    console.log("Response using approach2 : ", await response1.json())
    await expect(response1).toBeOK()
});

test('Get response using approach3', async ()=>{
    const response1 =await reqContext1.get('/booking');
    console.log("Response using approach1 : ", await response1.json())
    await expect(response1).toBeOK()
});

test.only('Get response using approach4', async ({request})=>{
    const response1 =await request.get('/booking');
    console.log("Response using approach1 : ", await response1.json())
    await expect(response1).toBeOK()
});

