import{test,expect} from '@playwright/test'
import {HomePage} from '../pages/HomePage'

let homepage = new HomePage()

test("Validate the Table in the site",async({browser})=>{

   const context = await browser.newContext()
   const page = await context.newPage()
   page.goto(HomePage.appURL)
   homepage.elementsClick(page)
   homepage.webTableClick(page)

   console.log(await page.title())

   await page.waitForTimeout(15000)



})