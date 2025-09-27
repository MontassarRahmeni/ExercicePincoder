// 1. Declare a function fullName and print your full name.
function fullName() {
  console.log("Montassar Rahmani");
}
fullName();

// 2. Function with parameters
function test(firstName, lastName) {
  return firstName + " " + lastName;
}
console.log(test("Montassar", "Rahmani"));

// 3. Function addNumbers
function addNumbers(num1, num2) {
  return num1 + num2;
}
console.log(addNumbers(5, 7));

// 4. Area of rectangle
function areaOfRectangle(length, width) {
  return length * width;
}
console.log(areaOfRectangle(6, 4));

// 5. Perimeter of rectangle
function perimeterOfRectangle(length, width) {
  return 2 * (length + width);
}
console.log(perimeterOfRectangle(6, 4));

// 6. Volume of rectangular prism
function volumeOfRectPrism(length, width, height) {
  return length * width * height;
}
console.log(volumeOfRectPrism(2, 3, 4));

// 7. Area of circle
function areaOfCircle(r) {
  const PI = 3.14;
  return PI * r * r;
}
console.log(areaOfCircle(5));

// 8. Circumference of circle
function circumOfCircle(r) {
  const PI = 3.14;
  return 2 * PI * r;
}
console.log(circumOfCircle(5));

// 9. Density = mass / volume
function density(mass, volume) {
  return mass / volume;
}
console.log(density(10, 2));

// 10. Speed = distance / time
function speed(distance, time) {
  return distance / time;
}
console.log(speed(100, 2));

// 11. Weight = mass * gravity
function weight(mass, gravity) {
  return mass * gravity;
}
console.log(weight(60, 9.81));

// 12. Convert Celsius to Fahrenheit
function convertCelsiusToFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}
console.log(convertCelsiusToFahrenheit(30));
