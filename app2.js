// 1. Quadratic equation ax² + bx + c = 0
function solveQuadratic(a, b, c) {
  let discriminant = b * b - 4 * a * c;
  if (discriminant > 0) {
    let root1 = (-b + Math.sqrt(discriminant)) / (2 * a);
    let root2 = (-b - Math.sqrt(discriminant)) / (2 * a);
    return [root1, root2];
  } else if (discriminant === 0) {
    let root = -b / (2 * a);
    return [root];
  } else {
    return "No real roots";
  }
}
console.log(solveQuadratic(1, -3, 2)); // [2,1]

// 2. Print array values
function printArray(arr) {
  for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
  }
}
printArray([1, 2, 3, 4, 5]);

// 3. Swap values
function swapValues(x, y) {
  let temp = x;
  x = y;
  y = temp;
  return [x, y];
}
console.log(swapValues(3, 5));

// 4. Reverse array
function reverseArray(arr) {
  let reversed = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    reversed.push(arr[i]);
  }
  return reversed;
}
console.log(reverseArray([1, 2, 3, 4]));

// 5. Capitalize array of strings
function capitalizeArray(arr) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    result.push(arr[i].toUpperCase());
  }
  return result;
}
console.log(capitalizeArray(["apple", "banana", "cherry"]));

// 6. Add item
function addItem(arr, item) {
  arr.push(item);
  return arr;
}
console.log(addItem([1, 2, 3], 4));

// 7. Remove item
function removeItem(arr, index) {
  arr.splice(index, 1);
  return arr;
}
console.log(removeItem([10, 20, 30, 40], 2));

// 8. Sum of numbers
function sumOfNumbers(n) {
  let sum = 0;
  for (let i = 0; i <= n; i++) {
    sum += i;
  }
  return sum;
}
console.log(sumOfNumbers(5));

// 9. Sum of odd numbers
function sumOfOdds(n) {
  let sum = 0;
  for (let i = 1; i <= n; i += 2) {
    sum += i;
  }
  return sum;
}
console.log(sumOfOdds(5));

// 10. Sum of even numbers
function sumOfEven(n) {
  let sum = 0;
  for (let i = 0; i <= n; i += 2) {
    sum += i;
  }
  return sum;
}
console.log(sumOfEven(6));
