import React, { useState, useMemo } from "react";

function Demo() {
  const [text, setText] = useState(0);
  const [isDarkTheme, setIsDarkTheme] = useState(false);

  console.log("Component rendering...");

  // HEAVY CALCULATION FUNCTIONS
  function nthPrime(n) {
    let count = 0;
    let num = 1;
    while (count < n) {
      num++;
      if (isPrime(num)) count++;
    }
    return num;
  }

  function isPrime(num) {
    if (num < 2) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
      if (num % i === 0) return false;
    }
    return true;
  }

  // ✅ THE FIX: Wrap the heavy calculation in useMemo
  const cachedPrime = useMemo(() => {
    console.log("Heavy calculation running...");
    return nthPrime(text);
  }, [text]);
  // Notice the dependency array! It only recalculates if 'text' changes.

  return (
    <div
      className={`p-4 m-4 w-96 h-96 border border-black ${isDarkTheme ? "bg-gray-900 text-white" : "bg-white text-black"}`}
    >
      <h2>Demo: useMemo</h2>

      <button
        className="bg-blue-500 p-2 text-white mb-4"
        onClick={() => setIsDarkTheme(!isDarkTheme)}
      >
        Toggle Theme
      </button>

      <div>
        <input
          className="border border-red-700 text-black"
          type="number"
          value={text}
          onChange={(e) => setText(Number(e.target.value))}
        />
      </div>

      <p className="mt-4 text-red-700">Input: {text}</p>

      {/* Use the cached variable instead of calling the function directly */}
      <h2 className="text-yellow-500">nthPrime: {cachedPrime} </h2>
    </div>
  );
}

export default Demo;
