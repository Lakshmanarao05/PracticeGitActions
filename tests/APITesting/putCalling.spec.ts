import {test, expect, request} from '@playwright/test';
test('API testing - PUT call', async ({request}) =>{
const response = await request.put('/booking/2', {headers:{
    Authorization: "Basic YWRtaW46cGFzc3dvcmQxMjM=",  
},
data : {
    "firstname" : "Rakesh",
    "lastname" : "Gunti",
    "totalprice" : 2030,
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
expect(response.ok()).toBeTruthy();
expect(response.statusText()).toEqual("OK");
expect(jsonResponse).toMatchObject({
  firstname: 'Rakesh',
  lastname: 'Gunti',
  totalprice: 2030,
  depositpaid: true,
  bookingdates: { checkin: '2018-01-01', checkout: '2019-01-01' },
  additionalneeds: 'Breakfast'
})
expect(jsonResponse.additionalneeds).toEqual('Breakfast');
})