import{test,expect} from '@playwright/test'

test("Anagram validation",async()=>{

   let a:string = "ACCBB"
   let b:string = "AAB"

   if(a.length != b.length){
    return false
   }else{
    const s = a.split("").sort().join("")
    const t = b.split("").sort().join("")
    console.log(s,t)
    return s === t
   }





})

test.only("Linera method to validate anagram",async()=>{

   
function isAnagram(s1: string, s2: string): boolean {
  // Normalize strings (optional depending on requirements: remove spaces, lowercase)
 // const str1 = s1.replace(/\s+/g, '').toLowerCase();
  //const str2 = s2.replace(/\s+/g, '').toLowerCase();

  // Fail fast if lengths differ
  if (s1.length !== s2.length) {
    return false;
  }

  const charCount: Record<string, number> = {};

  // Count character frequencies from the first string
  for (const char of s1) {
    charCount[char] = (charCount[char] ?? 0) + 1;
  }

  // Decrement counts using the second string
  for (const char of s2) {
    if (!charCount[char]) {
      return false;
    }
    charCount[char]--;
  }

  return true;
}

// Execution with interview inputs
const s: string = "hello";
const s2: string = "hlloe";

console.log(`Are "${s}" and "${s2}" anagrams? ->`, isAnagram(s, s2)); // Output: true
})