import { test, expect } from '@playwright/test'
import fs from 'fs'
import {parse} from 'csv-parse/sync'
import XLSX from 'xlsx'

const jsonpath = "testdata/credentials.json"

const loginData = JSON.parse(fs.readFileSync(jsonpath,'utf8'))

for(const {username,password} of loginData){

    test(`Login validation using ${username} and ${password}`,async({page})=>{

        await page.goto("https://login.salesforce.com/?locale=in")
        await page.locator("#username").fill(username)
        await page.locator("#password").fill(password)


        console.log(username)
        console.log(password)


        await page.waitForTimeout(5000)





        
        
        })
}








