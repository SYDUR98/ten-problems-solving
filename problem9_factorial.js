// Function to calculate the factorial of a number
function factorial(num) {
  let result = 1; // store the factorial result

  // loop from 1 to the given number
  for (let i = 1; i <= num; i++) {
    result *= i; // multiply result by current number
  }

  return result; // return the final factorial value
}

// function call and output
console.log(factorial(5)); // 120
