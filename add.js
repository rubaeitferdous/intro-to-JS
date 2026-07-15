const orangePrice = 20;
const mangoPrice = 20;
const totalPrice = orangePrice + mangoPrice;

console.log(orangePrice);
console.log(mangoPrice);
console.log(totalPrice);

const firstName = "Ananta";
const lastName = "Jalil";
const fullName = firstName + lastName;
console.log(fullName);

const numberString = "20.6";
//built in function
// const number = parseInt (numberString);
const number = parseFloat (numberString);
console.log(numberString);
console.log(typeof numberString);

const firstNumber = 0.1;
const secondNumber = 0.2;
const total = firstNumber + secondNumber;
const totalTwoDecimal = total.toFixed(2);
const totalTwoDecimalFloat = parseFloat(totalTwoDecimal);
console.log(totalTwoDecimalFloat);
