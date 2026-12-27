import { Locator, Page } from "playwright"

export class HomePage{

    static appURL = "https://demoqa.com/"

    constructor(){

        


    }

    elementsClick(page:Page){

        page.getByRole('link', { name: 'Elements' }).click()
       
    }

    webTableClick(page:Page){
        page.locator("//div[@class='element-list accordion-collapse collapse show']//child::li[4]").click()
    }


    enterProductName(productName:string){

        console.log(productName)
        

        


    }
}