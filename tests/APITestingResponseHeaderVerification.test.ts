import { test, expect } from '@playwright/test';

test("Fetch and Validate Response Headers", async ({ request }) => {
const getResponse = await request.get("https://restful-booker.herokuapp.com/booking/1") //Header for "Accept" has been added to config.ts

//Saving the header response in "headerValue" and then logging it
const headerValue = getResponse.headers()//Saving the headers in a JSON Object
console.log(headerValue)

//Assert
expect(headerValue.server).toEqual("Heroku")
expect(headerValue["x-powered-by"]).toEqual("Express")//Had to put the x-powered-by in array type bracket and commas as its not a single word, its seperated by hyphens


console.log("********************************************")

//Getting the headers response in an Array format, just a different way to display the header information compared to "headers"
const headersArrayValues = getResponse.headersArray()
console.log(headersArrayValues)

expect(headersArrayValues.length).toBe(10) //Asserting that we have 10 header values returned. confirmed by looking at response on Postman

console.log("******************************************************************")
//How to fetch the header values 1 by 1 and confirm they are 10 by using the forEach loop
headersArrayValues.forEach((header)=>{
    console.log(header)

    console.log("******************************************************************")
    console.log(header.name)//This will only print the names

    console.log("******************************************************************")
    console.log(header.value)//This will only print the Value

    console.log("******************************************************************")
    headersArrayValues.forEach((header)=> {
        console.log(header.name + ": :" + header.value)//This just prints the header names and values recieved
    })

})
})
