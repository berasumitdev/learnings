// count digit of a number
// 1000 -- 4

function countDigit(n) {
  let count = 0;

  // handle 0 no
  if (n === 0) return 1;
  // console.log(5/10); -- 0.5

  // handle -neg no
  n = Math.abs(n);
  while (n > 0) {
    n = Math.floor(n / 10); // at end it give 0
    count++;
  }
  return count;
}
console.log(countDigit(-8979));



// Math.abs();
// Math.floor();
// Math.ceil();
// Math.round();