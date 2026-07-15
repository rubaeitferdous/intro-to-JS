let price = 200;
let quantity = 3;
let discount = 10;

const totalPrice = price * quantity;
console.log( "Total Price: " + totalPrice);
const discountAmmount = totalPrice * 0.1;
console.log( "Discount Ammount: " + discountAmmount);
const finalPrice = totalPrice - discountAmmount;
console.log( "Final Price: " + finalPrice );
