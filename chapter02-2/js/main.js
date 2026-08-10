//main.js
let num1 = 8, num2 = 5;
let result;

//비교연산자
result = (num1 < num2);
console.log("result=" +  result);  //false

result = (num1 >= num2);
console.log("result=" +  result); //true

result = (num1 != num2); 
console.log("result=" +  result); //true

result = (num1 == num2); 
console.log("result=" +  result); //false

//논리연산자
result = (num1 > 5 && num2 < 10);
console.log("result=" +  result); //true

result = (num1 > 5 || num2 < 5);
console.log("result=" +  result); //true

result = !(num1 > 5);
console.log("result=" +  result); //false