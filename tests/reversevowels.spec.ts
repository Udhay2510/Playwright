import {test,expect} from '@playwright/test'

function reverseVowels(input:string):string {

    const vowels = new Set(['a','e','i','o','u','A','E','I','O','U'])
    const chars = input.split('')
    let left=0
    let right=chars.length-1

    while(left<right){
        while(left<right && !vowels.has(chars[left])){
            left++
        }

        while(left<right && !vowels.has(chars[right])){
            right--
        }

        if(left<right){

            [chars[left],chars[right]]=[chars[right],chars[left]]
            left++
            right--
        }

    return chars.join('')
    }

}

    test.describe('Vowels',async()=>{
        test("Reverse vowels in the string",async()=>{

            const inputString:string = "Programming"
            const outputString:string = "Prigrammong"

            const result:string = reverseVowels(inputString)
            console.log(`Input: ${inputString} | Output: ${result}`)
            expect(result).toBe(outputString)
        })

    })



