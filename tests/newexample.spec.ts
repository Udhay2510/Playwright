import{test,expect} from "@playwright/test"

test(`loginpage validation`,async ({page})=>{

    await page.goto("")
    await page.locator("").fill("")
    await page.locator("").fill("")


})