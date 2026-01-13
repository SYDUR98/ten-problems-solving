//The problem asks to count how many vowels are in a given string...
function countVowels(str) {
  let count = 0;
  let vowels = "aeiouAEIOU"; // create  a string of vowels
  
  // through loop each character of the input string.
  for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i])) {  // check if it exists in the vowels string
      count++;   // if yes increase the counter
    }
  }
  return count;  // finally i return the total count
}

console.log(countVowels("programming")); // call the function 



