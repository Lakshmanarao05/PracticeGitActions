import {test, expect, request} from '@playwright/test';
test('Get specific resource using traditional approach', async ({request}) =>{
    const response = await request.get('https://restful-booker.herokuapp.com/booking/1',{headers:{
        Accept : 'application/json'
    }
    });
    console.log("Booking details of ID1 : ", await response.json())
    await expect(response).toBeOK();

});
test('Get specific resource using reqContext', async ()=>{
    const reqContext = await request.newContext(
       {baseURL:'https://restful-booker.herokuapp.com',
        extraHTTPHeaders:{
            Accept:'application/json'
        }
       })
    const response = await reqContext.get('/booking/2')
    console.log("Booking details of ID2 : ",await response.json());
    await expect(response).toBeOK()

})
test('Get specific resource using path parameter', async ({request})=>{
    const response = await request.get('https://restful-booker.herokuapp.com/booking/205')
    console.log("Booking details of ID_205 : ",await response.json());
    await expect(response).toBeOK()
})
test('Get specific resource using query parameter', async ({request})=>{
    //const response = await request.get('/booking?firstname=Josh&lastname=Allen')
    const response = await request.get('/booking',{params:{
        firstname:"Josh",
        totalprice: 111
    }
})
    console.log("Booking details of ID_205 : ",await response.json());
    await expect(response).toBeOK()
})

test('Get specific resource validation', async ({request})=>{
    const response = await request.get('/booking/111')
    //console.log("Booking details of ID_111 : ",await response.json());
    expect(response.status()).toBe(200);
    expect(response.ok()).toBeTruthy();
    expect(await response.json()).toMatchObject({
    "firstname": "Josh",
    "lastname": "Allen",
    "totalprice": 111,
    "depositpaid": true,
    "bookingdates": {
        "checkin": "2018-01-01",
        "checkout": "2019-01-01"
    },
    "additionalneeds": "super bowls"
})
expect((await response.json()).firstname).toEqual('Josh');
})

test.only('Get resource validation on UI', async ({request, page})=>{
    const response = await request.get('https://api.demoblaze.com/entries')
    const jsonResponse = await response.json();
    console.log(jsonResponse.Items[0].title);
    await page.goto('https://www.demoblaze.com/')
    const text = await page.locator('.hrefch').nth(0).innerText();
    //const text = await page.locator(".hrefch[href='prod.html?idp_=1']").innerText();
    //expect(jsonResponse.Items[0].title).toBe(text)
    expect(jsonResponse.Items[0].title).toBe(text);
   
})