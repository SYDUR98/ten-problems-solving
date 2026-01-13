// Function to capitalize the first letter of each word in a string
function capitalizeWords(str) {
  let words = str.split(" "); // split string into words
  let result = []; // store capitalized words

  // loop through each word
  for (let i = 0; i < words.length; i++) {
    // capitalize first letter and add remaining characters
    let word = words[i][0].toUpperCase() + words[i].slice(1);
    result.push(word); // add to result array
  }

  return result.join(" "); // join words into a string
}

// function call and output
console.log(capitalizeWords("hello world")); // Hello World
