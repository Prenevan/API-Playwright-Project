import { test, expect } from '@playwright/test';

//This test includes the base endpoint being hit directly
test('API Testing - Post Call 1', async ({ request }) => {//added request to access API functions like GET, POST etc.


    //Saving the below request in resp1 constant 
    const resp1 = await request.post("/booking", {//Also adding in the request body(data) got from the API doc
        data:
        {
            "firstname": "Jim",
            "lastname": "Brown",
            "totalprice": 111,
            "depositpaid": true,
            "bookingdates": {
                "checkin": "2018-01-01",
                "checkout": "2019-01-01"
            },
            "additionalneeds": "Breakfast"
        }
    })
    //Saving as resp1.json to save the info in a json filejsonResponse() so we can read it and log it
    const jsonResponse = await resp1.json()
    console.log(jsonResponse)

    //Assert
    //Asserting the Resp1 because that response shows the response details like Status 200 OK and not the Json response
    expect(resp1.status()).toBe(200)
    expect(resp1.statusText()).toBe("OK")
    expect(resp1.ok()).toBeTruthy()
    
    //This Assert (jsonResponse), validates the actual Json Rsponse like firstName etc.
    expect(jsonResponse.booking).toMatchObject({
    firstname: 'Jim',
    lastname: 'Brown',
    totalprice: 111,
    depositpaid: true,
    bookingdates: { checkin: '2018-01-01', checkout: '2019-01-01' },
    additionalneeds: 'Breakfast'
  })
  //The booking.additinalneeds is done to access .additinalneeds within the booking array
    expect(jsonResponse.booking.additionalneeds).toEqual("Breakfast")
});


////////////////////////////////////////////USING A DIFFERENT WEBSITE//////////////////////////////////////////////////////////////
//https://demoblaze.com/


test("API with UI verification , Add to Cart", async ({ request }) => {
    //Saving request in a constant resp2
   const resp2 = await request.post("https://api.demoblaze.com/addtocart",{//Data is the payload which i got from devtools , Network Tab> Payload(View Source button) after clicking add to cart
        data:{"id":"d2c06900-ddc0-f3ab-444c-de35569683ea","cookie":"user=1833a6d0-fd10-d106-8758-1b522aae8813","prod_id":3,"flag":false}
    })

    //Assert also check website cart to see id device got added to the cart
    expect(resp2.status()).toBe(200)
})