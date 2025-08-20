import { test, expect } from '@playwright/test';
//Similar to PUT but only adding in what needs to be updated

test("API Testing - PATCH Call 1", async ({ request }) => {
    //Saving all the data to be PUT in a variable called respPut
    const respPatch = await request.patch("/booking/1", {
        headers: {
            Authorization: "Basic YWRtaW46cGFzc3dvcmQxMjM="//Other headers have been added to config.ts
        },
        data: {
            "firstname": "Sam",
            "lastname": "Blue"
           
        }
    })

    //Converting the respPut variable into a JSON Format
    const jsonRespSaved = await respPatch.json()
    console.log(jsonRespSaved)

    //Asserting the response status
    expect(respPatch.status()).toBe(200)
    expect(respPatch.statusText()).toBe("OK")
    expect(respPatch.ok()).toBeTruthy()

    //Asserting the Response body in the json format
    expect(jsonRespSaved).toMatchObject({
  firstname: 'Sam',
  lastname: 'Blue',
  totalprice: 111,
  depositpaid: true,
  bookingdates: { checkin: '2018-01-01', checkout: '2019-01-01' },
  additionalneeds: 'Breakfast'
})
//Asserting specific fields in the JSON Response
    expect(jsonRespSaved.additionalneeds).toEqual("Breakfast")

//Doing a GET call to confirm that we are getting the new booking ID or not to verify the PUT call
    const respGet = await request.get("https://restful-booker.herokuapp.com/booking/1")
    console.log(await respGet.json())//Logging the GET call in a JSON format

    expect(await respGet.json()).toMatchObject({
  firstname: 'Sam',
  lastname: 'Blue',
  totalprice: 111,
  depositpaid: true,
  bookingdates: { checkin: '2018-01-01', checkout: '2019-01-01' },
  additionalneeds: 'Breakfast'
})
})