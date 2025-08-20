import { test, expect } from '@playwright/test';

test("API Testing - PUT Call 1", async ({ request }) => {
    //Saving all the data to be PUT in a variable called respPut
    const respPut = await request.put("/booking/1", {
        headers: {
            Authorization: "Basic YWRtaW46cGFzc3dvcmQxMjM="//Other headers have been added to config.ts
        },
        data: {
            "firstname": "Billy",
            "lastname": "Brown",
            "totalprice": 112,
            "depositpaid": true,
            "bookingdates": {
                "checkin": "2018-01-01",
                "checkout": "2019-01-01"
            },
            "additionalneeds": "Chops"
        }
    })

    //Converting the respPut variable into a JSON Format
    const jsonRespSaved = await respPut.json()
    console.log(jsonRespSaved)

    //Asserting the response status
    expect(respPut.status()).toBe(200)
    expect(respPut.statusText()).toBe("OK")
    expect(respPut.ok()).toBeTruthy()

    //Asserting the Response body in the json format
    expect(jsonRespSaved).toMatchObject({
  firstname: 'Billy',
  lastname: 'Brown',
  totalprice: 112,
  depositpaid: true,
  bookingdates: { checkin: '2018-01-01', checkout: '2019-01-01' },
  additionalneeds: 'Chops'
})
//Asserting specific fields in the JSON Response
    expect(jsonRespSaved.additionalneeds).toEqual("Chops")

//Doing a GET call to confirm that we are getting the new booking ID or not to verify the PUT call
    const respGet = await request.get("https://restful-booker.herokuapp.com/booking/1")
    console.log(await respGet.json())//Logging the GET call in a JSON format

    expect(await respGet.json()).toMatchObject({
  firstname: 'Billy',
  lastname: 'Brown',
  totalprice: 112,
  depositpaid: true,
  bookingdates: { checkin: '2018-01-01', checkout: '2019-01-01' },
  additionalneeds: 'Chops'
})
})