// Here we need to calculate the sum of all numbers in an array.
function sumArray(arr) {
  let sum = 0;  //create a variable sum and initialize it to 0

  //loop through each number in the array
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];  //Add each number to sum.
  }
  return sum; //return sum
}

console.log(sumArray([1, 2, 3, 4])); // calling the funtion and disply



