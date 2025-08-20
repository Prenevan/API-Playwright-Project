import { test, expect } from '@playwright/test';

test("Delete call for API Testing", async ({ request }) => {
    //
   const respDelete = await request.delete("https://restful-booker.herokuapp.com/booking/4", {
    headers: {
            Authorization: "Basic YWRtaW46cGFzc3dvcmQxMjM="//Other headers have been added to config.ts
        }
   })

   //Assert
   expect(respDelete.status()).toBe(201)

   //Asserting the actual text from the text response
   const respDelText = await respDelete.text()//Using text here as the response is in a text format and not json\
   console.log(respDelText)
   expect(respDelText).toEqual("Created")//Created is just what the developers used to say the delete is complete

   //Doing a GET call to confirm if the transaction has been deleted
   const respGet = await request.get("https://restful-booker.herokuapp.com/booking/4")
   console.log(respGet.status())//Printing the status which should be 404

   expect(respGet.status()).toBe(404)
})