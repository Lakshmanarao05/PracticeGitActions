import {test, expect, request} from '@playwright/test';
import ApiJson from "../../testdata/apidata.json";
test('API tesing - pass request body from json for POST call', async ({request}) =>{
    const response = await request.post("/booking", {
        data : ApiJson
    })
    const jsonResponse = await response.json();
    console.log(jsonResponse);
    expect(jsonResponse.booking).toMatchObject(ApiJson);
    expect(jsonResponse.booking.firstname).toEqual(ApiJson.firstname);
})

test.only("API testing - Pass request payload from JSON for PUT call", async ({request}) =>{
    const response = await request.put("https://restful-booker.herokuapp.com/booking/2020", {headers:
        {
            Authorization: "Basic YWRtaW46cGFzc3dvcmQxMjM="
        },
        data:ApiJson 
    })
    const jsonResponse = await response.json();
    console.log(jsonResponse);
    expect(jsonResponse).toMatchObject(ApiJson);
    expect(jsonResponse.firstname).toEqual(ApiJson.firstname);

})