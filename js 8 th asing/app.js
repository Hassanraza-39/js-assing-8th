
function greetUser() {
  console.log("Hello Hassan!");
}

greetUser();




function addNumbers(a, b) {
  console.log("Sum:", a + b);
}

addNumbers(10, 20);
addNumbers(5, 7);




function multiplyNumbers(x, y) {
  return x * y;
}

let answer = multiplyNumbers(4, 6);
console.log("Multiply Result:", answer);



 
let globalMessage = "Main global variable hoon";

function scopeTest() {

  let localMessage = "Main local variable hoon";
  
  console.log(globalMessage); 
  console.log(localMessage);  
}

scopeTest();

console.log(globalMessage); 
