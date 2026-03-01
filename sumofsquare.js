function sumOfSquares(arr) {
  let total = 0;

  for (let i = 0; i < arr.length; i++) {
    total += arr[i] * arr[i];
  }

  console.log("Sum of squares is:", total);
}

sumOfSquares([2, 3, 4]);