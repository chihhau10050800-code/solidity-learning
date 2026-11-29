const ticketPrice = 100;
const quantity = 3;
const discount = 50;

const subtotal = ticketPrice * quantity;
const total = subtotal - discount;

console.log(`Total price after discount: ${total}`);