import{test,expect} from '@playwright/test'

// test('Validate string reversal',async ({page})=>{

//     const inputString = "Hello"
//     let reverseStr = ""

//     let i = inputString.length - 1

//     while(i>=0){
//         reverseStr = reverseStr + inputString[i]
//         i=i-1
//     }

//     console.log("Reversed String is : " + reverseStr)

//     // for(let i=inputString-1;i>0;i++){
//     //     reversedStr = reversedStr + inputString[i]

//     // }


// })


//  test('Validate reverse of string using for loop',async ()=>{


//     const str = "UDHAY"
//     let newStr = ""
//     console.log("Original String is : " + str)

//     for(let i = str.length -1;i>=0;i--){

//         newStr = newStr + str[i]
//         //i=i-1
//     }

//     console.log("Reversed String is : " + newStr)

    
//  })

 test.only('test',async({page})=>{

    await page.goto("https://www.google.com/")

    page.locator("//div[@class='SDkEP']//child::textarea").fill("Playwright")
    
    page.locator("//div[@class='eemHY T14B5e iThwld']//child::input[@class='gNO89b']").click()

    await page.waitForTimeout(10000)
     
    console.log(page.title())


 })