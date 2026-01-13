// Function to check if a string is a palindrome
function isPalindrome(str) {
  let reversed = ""; // store the reversed string

  // loop from the last character to the first
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i]; // add each character to reversed
  }

  // compare original string with reversed string
  return str === reversed;
}

// function calls and output
console.log(isPalindrome("madam")); // true
console.log(isPalindrome("hello")); // false
