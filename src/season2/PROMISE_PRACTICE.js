// promise is new way to handle async task in single threaded synchronous js language
// -->> previosley we use call backs to handle async task but it has few disadvantages like inversion of controll and call back hell
// -> promise is a object which represents  eventual completion or rejection of a async task of js

// let suppose we build a ecomerse cart
const cart = ["mobile", "laptop"];

// async task & sequential
// 1. place order
// 2. proceed to payment
// 3. generate bill
// 4. confirm message

// first i create 4 promise method (PRODUCER)

function validateCart(cart) {
  return false;
}

function placeOrder(cart) {
  const promise = new Promise(function (resolve, reject) {
    // write business logif

    console.log("__inside_place_order_function__", cart[0]);

    if (!validateCart(cart)) {
      const error = new Error("Cannot validate cart!!!");
      reject(error);
    }

    const order_id = "27_ap_od_5";
    resolve(order_id);
  });

  return promise;
}

function proceedToPayment(order_id) {
  console.log("__inside_payment_function__", order_id);
  // call new prmise api constructor

  const payment_promise = new Promise(
    // CB
    function (resolve, reject) {
      // business logic

      const is_payment_success = true;

      if (!is_payment_success) {
        const error = new Error("Payment failed!!!");
        reject(error);
      }

      const payment_info = "payment_27_april_axis#3456789743";
      resolve(payment_info);
    },
  );

  return payment_promise;
}

function genBill(payment_info) {
  console.log("__inside_gen_bill_function__", payment_info);

  const gen_bill_promise = new Promise(
    // call back function
    function (resolve, reject) {
      const validate_paymnet_info = true;

      if (!validate_paymnet_info) {
        const error = new Error("Error in generating bill!!!");
        reject(error);
      }

      const bill_id = "27_april_@5346578765#bill1";

      resolve(bill_id);
    },
  );

  return gen_bill_promise;
}

// now how to use promise chain (CONSUMER)

placeOrder(cart)
  .catch((err) => console.log("PLACE ORDER ERROR", err.message))
  .then((order_id) => proceedToPayment(order_id))
  .catch((err) => console.log("PAYMENT ERROR", err.message))
  .then((payment_info) => genBill(payment_info))
  .catch((err) => console.log("GEN BILL ERROR", err.message))
  .then((data) => console.log("GEN BILL ID", data));
/*

op:
  __inside_place_order_function__ mobile
PROMISE_PRACTICE.js:87 PLACE ORDER ERROR Cannot validate cart!!!
PROMISE_PRACTICE.js:39 __inside_payment_function__ undefined
PROMISE_PRACTICE.js:63 __inside_gen_bill_function__ payment_27_april_axis#3456789743
PROMISE_PRACTICE.js:92 GEN BILL ID 27_april_@5346578765#bill1

--> why we get response like that?? because though we handle catch after catch then ( promise chain continue to run )

--> how to fix

__use singe catch at end__
[__IMPORTANT__]
placeOrder(cart)
  .then((order_id) => proceedToPayment(order_id))
  .then((payment_info) => genBill(payment_info))
  .then((data) => console.log("GEN BILL ID", data))
  .catch((err) => console.log("ERROR:", err.message));
*/
