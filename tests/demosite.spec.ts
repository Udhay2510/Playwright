import {test,expect} from '@playwright/test'
import fs from 'fs'


const jsonPath="testdata/credentials.json"

const jsonParse = JSON.parse(fs.readFileSync(jsonPath,'utf-8'))

for(const {username,email,phone,address} of jsonParse){

test(`Data Entry Validation with $(username),$(email),$(phone),$(address)`,async({browser})=>{
    
    const context = await browser.newContext()
    const page =  await context.newPage()
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.getByRole('textbox',{name:'Name'}).fill(username)
    await page.getByRole('textbox',{name:'Email'}).fill(email)

    await page.getByRole('textbox',{name:'Phone'}).fill(phone)
    await page.getByRole('textbox',{name:'Address'}).fill(address)

    await page.waitForTimeout(5000)

})

}

