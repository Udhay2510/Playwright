import {test,expect} from '@playwright/test'
import fs from 'fs'
import {parse} from 'csv-parse/sync'
import XLSX from 'xlsx'

const excelpath = "testdata/Datasheet.xlsx"

const readerFile = fs.readFileSync(excelpath)

const workbook = XLSX.read(readerFile)

const sheetName = workbook.SheetNames[0]

const convertedJsonData = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName])

for(const row of convertedJsonData){


}





