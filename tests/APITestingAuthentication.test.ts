import { test, expect } from '@playwright/test';


//This will run Before All tests so we can create and add the new token to the tests that need it
let tokenValue; //Just saving the whole function/Token in "tokenValue" 
test.beforeAll("Creating a Basic Auth Token", async ({ request }) => {
    //Saving the new token in respToken variable
    const respToken = await request.post("https://restful-booker.herokuapp.com/auth", {
        data: {
            "username": "admin",
            "password": "password123"
        }
    })

    //Saving the "respToken.json" into "tokenValue" to be used in other tests 
    tokenValue = (await respToken.json()).token//Adding token at the end as thats the only value/text we want from the response

    console.log(await respToken.json())//Saving the response in a JSON format so we can read it
})

test("Authentication of PUT call using Basic Authentication(Like in Postman) ", async ({ request }) => {
    //
    const resPut = await request.put("https://restful-booker.herokuapp.com/booking/1", {
        headers: {
            cookie: "token=" + tokenValue //This is the token from above so it will be for eg. "token": "09287904c504e87"
        },
        data: {
            "firstname": "James",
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

    expect(resPut.status()).toBe(200)

})


test("Authentication of Delete call using basic Authentication", async({ request })=>{

    const respDelete = await request.delete("https://restful-booker.herokuapp.com/booking/5", {
        headers: {
            cookie: "token=" + tokenValue //This is the token from above so it will be for eg. "token": "09287904c504e87"
        }
    })

    expect(respDelete.status()).toBe(201)
})





// test("Authentication with API Key", async ({ request }) => {

//     const resp = await request.put("https://restful-booker.herokuapp.com/booking/1", {
//         headers: {
//             Authorization: "Basic YWRtaW46cGFzc3dvcmQxMjM=" //API Key, the rest of the headers are in config.ts file
//         },
//         data: {//Body
//             "firstname": "Wish",
//             "lastname": "Brown",
//             "totalprice": 111,
//             "depositpaid": true,
//             "bookingdates": {
//                 "checkin": "2018-01-01",
//                 "checkout": "2019-01-01"
//             },
//             "additionalneeds": "Breakfast"
//         }
//     })

//     expect(resp.status()).toBe(200)
// })