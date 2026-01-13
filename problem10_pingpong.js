// Function to print numbers from 1 to 20 with PingPong rules
function pingPong() {

  // loop from 1 to 20
  for (let i = 1; i <= 20; i++) {

    // check if number is divisible by both 3 and 5
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");

    // check if number is divisible by 3
    } else if (i % 3 === 0) {
      console.log("Ping");

    // check if number is divisible by 5
    } else if (i % 5 === 0) {
      console.log("Pong");

    // print the number if none of the above conditions match
    } else {
      console.log(i);
    }
  }
}

// run the function
pingPong();
