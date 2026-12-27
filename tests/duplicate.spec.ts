import{test,expect} from '@playwright/test'

test('Duplicate words in the String',async()=>{

    const inputText = "Calculated Risks".toLowerCase()
    const counts = new Map<string,number>()
    for(const letters of inputText){
        if(counts.has(letters)){
            const count = Number(counts.get(letters))
            counts.set(letters,count+1)
        }
        else{
            counts.set(letters,1)
        }

    }

    console.log("Duplicate words are:",counts)


})