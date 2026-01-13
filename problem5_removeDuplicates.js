// In this problem, we remove duplicate numbers from an array.
function removeDuplicates(arr) {
  let unique = [];   // create an empty array unique.

  // Loop through the input array.
  for (let i = 0; i < arr.length; i++) {
    if (!unique.includes(arr[i])) {  // If the current number is not in unique
      unique.push(arr[i]); // add in the qunique array
    }
  }
  return unique; // return unique array
}


console.log(removeDuplicates([1, 2, 2, 3, 4, 4])); // calling function and display



