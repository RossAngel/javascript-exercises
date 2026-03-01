function findMostFrequent(arr) {
  let count = {};
  let maxCount = 0;
  let mostFrequent;

  for (let i = 0; i < arr.length; i++) {
    let item = arr[i];

    count[item] = (count[item] || 0) + 1;

    if (count[item] > maxCount) {
      maxCount = count[item];
      mostFrequent = item;
    }
  }

  console.log("Most frequent item:", mostFrequent);
  console.log("Appears", maxCount, "times");
}

findMostFrequent([1, 3, 2, 3, 4, 3, 2]);