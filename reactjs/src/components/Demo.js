import React, { useState } from 'react'

function Demo() {

  const [text,setText]=useState(0);

  console.log("rendering...")

  // if i updateState it agsain call fn everytime 

  // calculation heavy operation - usecase of useMemo()
function nthPrime(n) {
  let count = 0;
  let num = 1;

  while (count < n) {
    num++;

    if (isPrime(num)) {
      count++;
    }
  }

  return num;
}

function isPrime(num) {
  if (num < 2) return false;

  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      return false;
    }
  }

  return true;
}

  return (
    <div className='p-4 m-4 w-96 h-96 border border-black'>
      
      Demo

      <div>

        <input className='border border-red-700' type='number' value={text} onChange={(e)=>setText(e.target.value)}/>
      </div>

      <p className='mt-4 text-red-700'>{text}</p>
      <h2 className='text-yellow-500'>nthPrime: {nthPrime(text)} </h2>
      </div>
  )
}

export default Demo