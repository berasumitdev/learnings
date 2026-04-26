/*
const url = "https://jsonplaceholder.typicode.com/todos/1";

console.log("start");

const promise1=fetch(url);
const promise2=promise1.then(function(res){
  return res.json();
})

console.log(promise2.then(function(data){
  console.log(data);
}))

console.log("end");


op:
start
EP3_CREATE_PROMISE_CHAINING_ERROR_HANDLING.js:11 Promise {<pending>}
EP3_CREATE_PROMISE_CHAINING_ERROR_HANDLING.js:15 end
EP3_CREATE_PROMISE_CHAINING_ERROR_HANDLING.js:12 {userId: 1, id: 1, title: 'delectus aut autem', completed: false}
*/

// _____________________DEEP DIVE INTO CREATE PROMISE/ ERROR HANDLING/ PROMISE CHAINING______________________

const cart = ["laptop", "mobile", "mouse"];

// promise consumer
const promise = createOrder(cart); // async fn return promise and data is order_id

console.log(promise);
// Promise {<pending>}
// 123 // 3 sec later

promise
  .then(
    // success part -- if promise give resolve
    function (orderId) {
      proceedToPayment(orderId);
    },
  )
  .catch(
    // HOW WE HANDLE ERROR GRACEFULLY??
    // if promise rejected
    //failure callback

    function (err) {
      console.log(err.message);
    },
  );

// promise producer
function createOrder(cart) {
  // create promise -> Promise Constructor

  //_______________VERY VERY IMPORTANT________________
  // promise constructor take a function which will take **resolve** and **reject** function whaich was(pass by) given by js
  const pr = new Promise(function (resolve, reject) {
    // __write logic__
    // validate cart
    // crete order
    // order id

    if (!validateCart(cart)) {
      const error = new Error("cart is not valid");
      reject(error); // promise will be rejected state
    }

    //logic for create order
    const orderId = 123;

    if (orderId) {
      setTimeout(() => {
        resolve(orderId); // promise will be fulfilled state
      }, 2000);
    }
  });

  return pr;
}

function validateCart(cart) {
  return false;
}

function proceedToPayment(orderId) {
  console.log(orderId);
}



const cart2 = ["laptop", "mobile", "mouse"];

createOrder(cart)
  .then((orderId) => {
    console.log("Order Created:", orderId);
    return proceedToPayment(orderId); // Returns a new promise
  })
  .then((paymentInfo) => {
    console.log("Payment Successful:", paymentInfo);
    return showOrderSummary(paymentInfo); // Returns another promise
  })
  .then((summary) => {
    console.log("Summary:", summary);
  })
  .catch((err) => {
    // This catches ANY error from the entire chain above
    console.error("Chain Error:", err.message);
  })
  .then(() => {
    // This will ALWAYS run regardless of success or failure above
    console.log("Process complete (cleanup).");
  })
   .then((data) => {
    // 2. This ALWAYS runs, even if the catch executed
    console.log("I will always run. Received:", data);
  });


// --- Producer Functions ---

function createOrder(cart) {
  return new Promise((resolve, reject) => {
    if (cart.length === 0) reject(new Error("Cart is empty"));
    setTimeout(() => resolve("ORD_12345"), 1000);
  });
}

function proceedToPayment(orderId) {
  return new Promise((resolve, reject) => {
    // Simulate payment logic
    setTimeout(() => resolve({ status: "Paid", amount: 5000 }), 1000);
  });
}

function showOrderSummary(paymentInfo) {
  return new Promise((resolve) => {
    resolve("You bought 3 items for ₹5000");
  });
}
