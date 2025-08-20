import { test, expect } from '@playwright/test';
import ApiJson from "../testdata/apidata.json" //This is the file where I stored the data file which contains the request and response info(Makes test look cleaner)

test("API Testing - Pass request body from a JSON file for a POST call", async ({ request }) => {
    //Saving request in a constant respPost
   const respPost = await request.post("https://restful-booker.herokuapp.com/booking",{
    data: ApiJson.postcalldata //This ApiJson.postcalldata is the data thats being passed from the testdata/apidata.json file
   })

   const respPostJson = await respPost.json()
    //Assert 
    expect(respPostJson.booking).toMatchObject(ApiJson.postcalldata)
    expect(respPostJson.booking.additionalneeds).toEqual(ApiJson.postcalldata.additionalneeds)
})

test("API Testing - Pass request body from a JSON file for a PUT call", async ({ request }) => {
    //Saving request in a constant respPost
   const respPut = await request.put("https://restful-booker.herokuapp.com/booking/1",{
        headers: {
            Authorization: "Basic YWRtaW46cGFzc3dvcmQxMjM="//Other headers have been added to config.ts
        },
        data: ApiJson.putcalldata //This ApiJson.putcalldata is the data thats being passed from the testdata/apidata.json file
    })

   const respPutJson = await respPut.json()
    //Assert 
    expect(respPutJson).toMatchObject(ApiJson.putcalldata)
    expect(respPutJson.firstname).toEqual(ApiJson.putcalldata.firstname)
})