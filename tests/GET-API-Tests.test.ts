import { test, request, expect } from '@playwright/test';//Added request here for Practice 2 and 3
//API Docs for this project: https://restful-booker.herokuapp.com/apidoc/index.html#api-Booking-GetBookings

// This beforeAll is used for Practice 3, adding in the baseURL here so all tests can access it instead of just a single test
//Also saving the request into a variable reqContext2 to be called in the test
let reqContext2
test.beforeAll("Before All the Tests", async()=>{
    reqContext2 = await request.newContext({
      baseURL: "https://restful-booker.herokuapp.com", 
      extraHTTPHeaders:{//added in headers here if needed
        Accept: "application/json"
      }
    })
  
} )




//This test includes the base endpoint being hit directly
test('API Testing Get Practice 1', async ({ request }) => {//added request to access API functions like GET, POST etc.

  //Saving the response in resp1 so we can use it for asserting.
  //Also adding in the header that may be needed in some requests
  const resp1 = await request.get("https://restful-booker.herokuapp.com/booking", {
    headers:{
        Accept: "application/json"
    }
  })
  //Saving as resp.json to save the info in a json file so we can read it
  console.log(await resp1.json())

});


//the request.newContext is from line 1, the import
//This test includes the baseURL being seperated and saved in reqContext so we only need to add the path incase the test may need many different paths, we dont need to add the url all the time
test('API Testing Get Practice 2', async () => {

  //due to using the request in line 1, headers here will added by adding in extraHTTPHeaders after the baseURL
  const reqContext = await request.newContext({
    baseURL: "https://restful-booker.herokuapp.com", 
    extraHTTPHeaders: {
      Accept: "application/json"
    }
  })
  const resp1 = await reqContext.get("/booking")

  console.log(await resp1.json())

});


//This test adds the baseURL at the top of the page so all tests can use it, test access the base url by the reqContext2 variable
test('API Testing Get Practice 3', async () => {

  //The reqContext2 is taken from the top of the page as we created a function there
  const resp1 = await reqContext2.get("/booking")
  
  console.log(await resp1.json())

});


//BaseURL for this test will be saved in the config.ts file so all test pages will have access to it, can also add headers
test('API Testing Get Practice 4', async ({ request }) => {

  //The baseURL here is saved in config.ts file
  const resp1 = await request.get("/booking")
  
  console.log(await resp1.json())

});


//Using a dfferent urlParameter(ID) to get customer details
test('API Testing Get Practice 5', async ({ request }) => {

  //The baseURL here is saved in config.ts file
  const resp1 = await request.get("/booking/856")
  
  console.log(await resp1.json())

});


//Adding Query Parameters / Option 1
test('API Testing Get Practice 6', async ({ request }) => {

  //The baseURL here is saved in config.ts file
  const resp1 = await request.get("/booking?firstname=Josh&lastname=Allen")
  
  console.log(await resp1.json())

});

//Adding Query Parameters / Option 2 / Prefered method
test('API Testing Get Practice 7', async ({ request }) => {

  //The baseURL here is saved in config.ts file
  const resp1 = await request.get("/booking", {
    params:{//Adding in thr Query Params in here
      firstname: "Josh",
      lastname: "Allen"
    }
  }
  )
  
  console.log(await resp1.json())

});

//Practice for Asserts
//Using a dfferent urlParameter(ID) to get customer details / Practice 5 Original test
test('API Testing Get Practice 8', async ({ request }) => {

  //The baseURL here is saved in config.ts file
  const resp1 = await request.get("/booking/54")
  
  console.log(await resp1.json())

  //Assert
  expect(resp1.status()).toBe(200)
  expect(resp1.ok).toBeTruthy()
  expect(await resp1.json()).toMatchObject({
    firstname: 'Josh',
    lastname: 'Allen',
    totalprice: 111,
    depositpaid: true,
    bookingdates: { checkin: '2018-01-01', checkout: '2019-01-01' },
    additionalneeds: 'midnight snack'
  })
  
  //Saving the respons from the resp.json file into jsonresp and then asserting the firstname in the file
  const jsonresp = await resp1.json()
  expect(jsonresp.firstname).toEqual("Josh")

});


////////////////////////////////////////////USING A DIFFERENT WEBSITE//////////////////////////////////////////////////////////////
//https://demoblaze.com/

//Comparing the API response to the the actual UI on the website 
test('API with UI verification', async ({ request, page }) => {//Added page so we can navigate to the webpage

  //Saving the response in resp1 so we can use it for asserting.
  const respAPISite = await request.get("https://api.demoblaze.com/entries")

  //Saving the respAPISite.json into a variable(jsonresp2) to access the information within it and then use the info to validate against the UI
  const jsonresp2 = await respAPISite.json()
  console.log(jsonresp2.Items[0].title)//Getting the title from the Items list and printing it

  //Going to the website UI
  await page.goto("https://demoblaze.com/")

  //Used the Pick locator option to find the locator and then compared it to jsonresp2 title
  await expect(page.getByRole('link', { name: 'Samsung galaxy s6' })).toHaveText(jsonresp2.Items[0].title)
});
