import {test, expect} from '@playwright/test';
test('creating data on server using post request', async ({request}) =>{
    const response = await request.post('/booking', {data:{
    "firstname" : "Jim",
    "lastname" : "Brown",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
}
 })
const jsonResponse = await response.json();
console.log(jsonResponse);
expect(response.status()).toBe(200);
expect(response.ok()).toBeTruthy()
expect(response.statusText()).toBe("OK")
expect(jsonResponse.booking).toMatchObject({
    firstname: 'Jim',
    lastname: 'Brown',
    totalprice: 111,
    depositpaid: true,
    bookingdates: { checkin: '2018-01-01', checkout: '2019-01-01' },
    additionalneeds: 'Breakfast'
  })
expect(jsonResponse.booking.additionalneeds).toBe('Breakfast');
});


test.only('post request prroduct add to cart', async ({request}) =>{
    const response = await request.post('https://api.demoblaze.com/addtocart', {data:{
   "id":"c07c6a1a-34be-5acb-eb3d-48443608e1a7",
   "cookie":"user=3826fd6e-5db6-5fb5-0d99-d807b79364f7",
   "prod_id":3,"flag":false
}
 })
expect(response.status()).toBe(200);
expect(response.statusText()).toBe("OK")
});