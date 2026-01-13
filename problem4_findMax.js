//This problem is about finding the largest number in an array.
function findMax(arr) {
  let max = arr[0];    //assuming the first element is the maximum

  //loop through the rest of the array.
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {  // if find a number greater than the current maximum
      max = arr[i];  //update the maximum
    }
  }
  return max; //return the maximum number
}


console.log(findMax([5, 1, 9, 3])); //  calling the functon and display it

