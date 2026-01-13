// This function is used to reverse a string.
function reverseString(str) {
  let reversed = "";   // declared an empty string
  for (let i = str.length - 1; i >= 0; i--) {  // for loop that starts from the last character of the string and moves backward to the first character.
    reversed += str[i];   // current character to the reversed string
  }
  return reversed;   // return reversed
}

console.log(reverseString("hello"));  // finally calling funtion and display
