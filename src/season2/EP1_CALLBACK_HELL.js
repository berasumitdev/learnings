// callback hell
// inversion of control

// js is synchronous single threaded language -- call stack can handle single code at a time

console.log("one")
console.log("two");
console.log("three");

// but if we wanto wait, async task!!

setTimeout(function(){
  console.log("cb")
},5000)

console.log("four")


// now see callback hell

// let in a ecart some async one by one sequence operation will perform
// addTocart -> payment -> orederSummary -> update wallet 

const cart=["shoe","watch","belt"];

api.createOrder(
  // create order will take anothre call back fn payment and its taks after order create it call payment fn
  cart,function(){
    api.payment(
      function(){
        api.orderSummary(
          function(){
            api.updateWallet();
          }
        )
      }
    )
  }
)

// this call back hell is very unmaintainable
// pyramid of doom -- problem --code grows horizontally

// inversion of control
// its mean -- we bliendly trust and give control of paymant to order function , now its responsibility to handle this when to call, and its very risky
api.createOrder(
  cart,function(){
    api.payment()
  }
  )