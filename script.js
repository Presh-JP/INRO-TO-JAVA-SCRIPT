let name = "nike";
console.log(name);

let age = 20;
console.log(age);

let bestFood = "platain";
console.log(bestFood);

console.log("my name is " + name + " i am " + age + " and i love " + bestFood);

/*
let name = "precious";
console.log(name);

let price = 4500;
let quantity = 8;
console.log(price * quantity);
let totalPrice = price * quantity;
console.log(totalPrice);

console.log("my name is " + name + "  i am buying goods worth " + totalPrice);
*/
/*
let priceOfPencil = 50;
let quantityOfPencil = 3;
let priceOfNotebook = 200;
let quantityOfNotebook = 2;
let priceOfRuler = 100;
let quantityOfRuler = 1;
let capital = 1000;
console.log(price * quaniity);
let totalPrice = price * quantity;
console.log(totalPrice);
console.log(totalPrice - capital);
*/
/*
const breadPrice = 500;
const eggPrice = 100;
const milkPrice = 800;

const breadQuantity = Number(prompt("how many bread are u buying"));
const eggPriceQuantity = Number(prompt("how many egg are u buying"));
const milkQuantity = Number(prompt("how many milk are u buying"));

const totalBread = breadPrice * breadQuantity;
const totalEgg = eggPrice * eggPriceQuantity;
const totalMilk = milkPrice * milkQuantity;

const totalPrice = totalBread + totalEgg + totalMilk;

amountPayed = Number(prompt("how much are u paying"));
const change = amountPayed - totalPrice;

console.log("bread total:" + totalBread);
console.log("egg total:" + totalEgg);
console.log("milk total:" + totalMilk);
console.log("total price" + totalPrice);
console.log("amount payed" + amountPayed);
console.log("change" + change);
alert("change is " + change);
alert("thank u for shopping with us");
*/

/*
const breadPrice = 700;
const eggPrice = 200;
const milkPrice = 1000;
const biscuitPrice = 20;

const breadQuantity = Number(prompt("how many bread are you buying"));
const eggQuantity = Number(prompt("how many egg are you buying"));
const milkQuantity = Number(prompt("how many milk are you buying"));
const biscuitQuantity = Number(prompt("how many biscuit are you buying"));

const totalBread = breadPrice * breadQuantity;
const totalEgg = eggPrice * eggQuantity;
const totalMilk = milkPrice * milkQuantity;
const totalBiscuit = biscuitPrice * biscuitQuantity;

const totalPrice = totalBread + totalEgg + totalMilk + totalBiscuit;
alert("your total bill is " + totalPrice);

amountPayed = Number(prompt("how much are u paying"));
const change = amountPayed - totalPrice;

console.log("total bread" + totalBread);
console.log("total egg" + totalEgg);
console.log("total milk" + totalMilk);
console.log("total biscuit" + totalBiscuit);
console.log("total price" + totalPrice);
console.log("amount payed" + amountPayed);
console.log("change" + change);
alert("change is" + change);
alert("thank u for shopping with us");
*/

/*
const jeans = 6000;
const tshirt = 3500;
const cap = 2000;

const jeansQuantity = Number(prompt("how many jeans are u buying"));
const tshirtQuantity = Number(prompt("how many tshirt are u buying"));
const capQuantity = Number(prompt("how many cap are u buying"));

const totalJeans = jeans * jeansQuantity;
const totalTshirt = tshirt * tshirtQuantity;
const totalCap = cap * capQuantity;

const totalPrice = totalJeans + totalTshirt + totalCap;
alert("your total bill is" + totalPrice);

let discount = 0;
if (totalPrice > 15000) {
  discount = 0.1 * totalPrice;
  console.log(" you got a 10% discount");
  alert("you got a 10% discount");
} else {
  console.log("no discount , spend more than 15000 to get 10% off");
  alert("no discount , spend more than 15000 to get 10% off");
}

let totalAfterDiscount = totalPrice - discount;

let amountPaid = Number(prompt("how much are you paying ?"));

let change = amountPaid - totalAfterDiscount;

console.log("jeans total " + totalJeans);
console.log("Tshirt total " + totalTshirt);
console.log("cap Total " + totalCap);
console.log("cart total " + totalPrice);
console.log(" discount is " + discount);
console.log("Total after discount" + totalAfterDiscount);
console.log("Amount Paid " + amountPaid);
console.log("change " + change);

// extra: if customer underpaid
if (change < 0){
console.log(" you didnt pay enough, you still owe " + change);
} else {
 console.log(" transaction complete your change is " + change)
}
*/

/*
power bank is 10,000
earphone is 3,000
phone stand is 2000

if we spend 15000 or more we get 10%
if we spend 25,000 or more we get 15%
if we spend 40,000 or more we get 20% and a free phone case
otherwise no discount

calculate and log the change, or show much is needed 
*/
/*
const powerBankPrice = 10000;
const earphonePrice = 3000;
const phoneStandPrice = 2000;

let powerBankQty = Number(prompt(" how many powerbanks are you buying ?"));
let earphoneQty = Number(prompt(" how many earpone are you buying ?"));
let phoneStandQty = Number(prompt(" how many phone stands are you buying ?"));

let totalPowerBank = powerBankQty * powerBankPrice;
let totalEarphone = earphonePrice * earphoneQty;
let totalPhonestand = phoneStandPrice * phoneStandQty;

let totalCost = totalEarphone + totalPowerBank + totalPhonestand;
console.log(" total bil is " + totalCost);

let discount = 0;
let discountRate = 0;
let freeGift = false;

if (totalCost >= 40000) {
  discountRate = 0.2;
  discount = discountRate * totalCost;
  freeGift = true;
  console.log(" you got a 20% discount");
  console.log(" you also got a free phone case");
} else if (totalCost >= 25000) {
  discountRate = 0.15;
  discount = discountRate * totalCost;
  console.log(" you got a 15% discount");
} else if (totalCost >= 15000) {
  discountRate = 0.1;
  discount = discountRate * totalCost;
  console.log(" you got a 10% discount");
} else {
  console.log(
    " no discount applied, spend 15000 or more to get discount and free gift"
  );
}

let finalTotal = totalCost - discount;

let amountPaid = Number(prompt(" how much is are you paying"));

let change = amountPaid - finalTotal;
console.log("your change is " + change);

console.log("-----------------RECEIPT---------------");
console.log(" Power Bank total : N " + totalPowerBank);
console.log(" phone stand total : N " + totalPhonestand);
console.log(" ear phone total : N " + totalEarphone);
console.log("total price : N " + totalCost);
console.log(" Discount : N " + discount);
console.log(" total to pay : N " + finalTotal);
console.log(" Amount paid : N " + amountPaid);
console.log(" Change : N " + change);
*/
/*
var name = "friends";
barbecue = 7000;
hollandiaYoughurt = 2000;
nob = 5;
noh = 5;
totalbill = barbecue * nob + hollandiaYoughurt * noh;
console.log(totalbill); */
/*
var name = "ivestment";
capital = 200000;
interest = 25 / 100;
profit = capital * interest;
console.log(profit);*/
/* 
var capital = 5000;
var rate = 30;
var time = 6;
rate = rate / 100;
a = capital * (1 + rate) ** time;
console.log("here is the final answer");
console.log(a);*/
