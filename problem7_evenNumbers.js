// The goal is to return all even numbers from an array
function findEvenNumbers(arr) {
  let evens = [];  // create an empty array evens

  // Loop through the input array.
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {   // For each number, check if it is divisible by 2
      evens.push(arr[i]); // If yes, push it to the evens array.
    }
  }
  return evens;  // Return the evens array
}

// Example
console.log(findEvenNumbers([1,2,3,4,5,6])); // calling the function and display

