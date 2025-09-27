// 1. Solve linear equation ax + b = 0
function solveLinEquation(a, b) {
  if (a === 0) {
    return "No solution";
  }
  return -b / a;
}
console.log(solveLinEquation(2, -4)); // x = 2

// 2. Solve quadratic equation ax² + bx + c = 0
function solveQuadratic(a, b, c) {
  let d = b * b - 4 * a * c;
  if (d > 0) {
    let x1 = (-b + Math.sqrt(d)) / (2 * a);
    let x2 = (-b - Math.sqrt(d)) / (2 * a);
    return [x1, x2];
  } else if (d === 0) {
    let x = -b / (2 * a);
    return [x];
  } else {
    return "No real roots";
  }
}
console.log(solveQuadratic(1, -3, 2));

// 3. Print array values
function printArray(arr) {
  for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
  }
}
printArray(["a", "b", "c"]);

// 4. Show date and time
function showDateTime() {
  const now = new Date();
  let day = now.getDate();
  let month = now.getMonth() + 1;
  let year = now.getFullYear();
  let hour = now.getHours();
  let minute = now.getMinutes();

  return `${day}/${month}/${year} ${hour}:${minute}`;
}
console.log(showDateTime());

// 5. Swap values
function swapValues(x, y) {
  let temp = x;
  x = y;
  y = temp;
  return [x, y];
}
console.log(swapValues(1, 2));

// 6. Reverse array
function reverseArray(arr) {
  let result = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    result.push(arr[i]);
  }
  return result;
}
console.log(reverseArray([1, 2, 3, 4]));

// 7. Capitalize array
function capitalizeArray(arr) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    result.push(arr[i].toUpperCase());
  }
  return result;
}
console.log(capitalizeArray(["montassar", "rahmani"]));

// 8. Add item
function addItem(arr, item) {
  arr.push(item);
  return arr;
}
console.log(addItem([1, 2, 3], 10));

// 9. Remove item
function removeItem(arr, index) {
  arr.splice(index, 1);
  return arr;
}
console.log(removeItem([10, 20, 30], 1));

// 10. Sum of numbers
function sumOfNumbers(n) {
  let sum = 0;
  for (let i = 0; i <= n; i++) {
    sum += i;
  }
  return sum;
}
console.log(sumOfNumbers(10));

// 11. Sum of odds
function sumOfOdds(n) {
  let sum = 0;
  for (let i = 1; i <= n; i += 2) {
    sum += i;
  }
  return sum;
}
console.log(sumOfOdds(10));

// 12. Sum of evens
function sumOfEven(n) {
  let sum = 0;
  for (let i = 0; i <= n; i += 2) {
    sum += i;
  }
  return sum;
}
console.log(sumOfEven(10));

// 13. Random user IP
function randomUserIp() {
  return (
    Math.floor(Math.random() * 256) +
    "." +
    Math.floor(Math.random() * 256) +
    "." +
    Math.floor(Math.random() * 256) +
    "." +
    Math.floor(Math.random() * 256)
  );
}
console.log(randomUserIp());

// 14. Random MAC address
function randomMacAddress() {
  let hexDigits = "0123456789ABCDEF";
  let mac = "";
  for (let i = 0; i < 6; i++) {
    let pair =
      hexDigits.charAt(Math.floor(Math.random() * 16)) +
      hexDigits.charAt(Math.floor(Math.random() * 16));
    mac += pair;
    if (i !== 5) mac += ":";
  }
  return mac;
}
console.log(randomMacAddress());

// 15. Random Hexa color
function randomHexaNumberGenerator() {
  let hex = "#";
  let chars = "0123456789abcdef";
  for (let i = 0; i < 6; i++) {
    hex += chars[Math.floor(Math.random() * 16)];
  }
  return hex;
}
console.log(randomHexaNumberGenerator());

// 16. Random user ID
function userIdGenerator() {
  let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let id = "";
  for (let i = 0; i < 7; i++) {
    id += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return id;
}
console.log(userIdGenerator());
