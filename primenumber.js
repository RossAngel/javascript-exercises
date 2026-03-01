function isPrime(number) {
  if (number <= 1) return false;

  for (let i = 2; i < number; i++) {
    if (number % i === 0) {
      return false;
    }
  }

  return true;
}

function checkFirstElement(arr) {
  if (arr.length === 0) {
    console.log("The array is empty.");
    return;
  }

  const firstNumber = arr[0];

  if (isPrime(firstNumber)) {
    console.log(firstNumber + " is a prime number.");
  } else {
    console.log(firstNumber + " is not a prime number.");
  }
}

checkFirstElement([11, 4, 6, 8]);