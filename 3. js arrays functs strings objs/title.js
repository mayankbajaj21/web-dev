function addNumbers() {
  let num1 = parseFloat(prompt("Enter the first number:"));
  let num2 = parseFloat(prompt("Enter the second number:"));
  let sum = num1 + num2;
  alert("The sum is: " + sum);
}
function multiplyNumbers() {
  let num1 = parseFloat(prompt("Enter the first number:"));
  let num2 = parseFloat(prompt("Enter the second number:"));
  let mult = num1 * num2;
  alert("The multiplication is: " + mult);
}
addNumbers();
multiplyNumbers();

let obj = new Object();
obj.name = "mayank";
obj.age = 19;
obj.job = "Developer";
obj.displayInfo = function () {
  console.log("Name: " + this.name);
  console.log("Age: " + this.age);
  console.log("Job: " + this.job);
};
console.log(obj.name);
console.log(obj.age);
console.log(obj.job);
obj.displayInfo();
let names = ["mayank"];
function printUpperCaseNames(arr) {
  for (let i = 0; i < arr.length; i++) {
    document.writeln(arr[i].toUpperCase());
  }
}
printUpperCaseNames(names);
window.onload = function () {
  let heading = document.getElementById("myHeading");
  heading.style.color = "blue"; // Change color to blue
};
