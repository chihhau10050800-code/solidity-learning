const saleOpen = true;
const ticketPrice = 120;
let stock = 8;
const requestedQuantity = 2;

if(!saleOpen){
    console.log("Sale is closed.");
}
else if(requestedQuantity<=0){
    console.log("Invalid quantity");
}
else if(requestedQuantity>stock){
    console.log("Not enough stock");
}
else{
const totalPrice = ticketPrice * requestedQuantity;
stock = stock - requestedQuantity;
console.log("Total price:", totalPrice);
console.log("Remaining stock:", stock);
}