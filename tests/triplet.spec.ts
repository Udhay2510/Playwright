import {test} from '@playwright/test'

test("Triplet Sum",async ()=>{ 

function tripletSum(input:string|null|undefined):string{

    if(!input || input.trim().length===0){
        return ""
    }

    const token = input.trim().split(/[\s],+/).filter(Boolean)
    const positives:number[] = []
    const negatives:number[]=[]

    for(const tokens of token){
        const num:number = Number(tokens)

        if(!Number.isInteger(num)){
            console.warn(`Skipping invalid integer: ${tokens}`)
            continue
        }

        if(num>=0){
            positives.push(num)
        }else{
            negatives.push(num)
        }

        
    }
    return [...positives, ...negatives].join(" ")
}

const input:string = "-5 3 -9 2 9 -14 -2 -10 8 5"
const expectedResult:string = tripletSum(input)

console.log(`Input: ${input}`)
console.log(`Output: ${expectedResult}`)

})
