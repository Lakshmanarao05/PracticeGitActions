import {test, expect} from '@playwright/test';
import ApiJson from "../../testdata/apidata.json";
test('API Tesing - PATCH calling', async ({request}) =>{
    const response = await request.patch('/booking/111',{
        headers:{
            Accept : 'application/json',
            'Content-Type' : 'application/json',
            Authorization : 'Basic YWRtaW46cGFzc3dvcmQxMjM=',
        },
        data:{
            firstname: 'Lakshmana',
            lastname: 'Potnuru',
        }
    })
    const jsonResponse = await response.json()
    console.log(jsonResponse);
    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe("OK");
    expect(response.ok()).toBeTruthy();
    expect(jsonResponse).toMatchObject({
        firstname: 'Lakshmana',
        lastname: 'Potnuru',
        totalprice: 111,
        depositpaid: true,
        bookingdates: { checkin: '2018-01-01', checkout: '2019-01-01' },
        additionalneeds: 'Breakfast'
        })
    expect(jsonResponse.firstname).toEqual('Lakshmana')
})