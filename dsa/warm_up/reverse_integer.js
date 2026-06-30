// reverse integer
// 123 = 321
// -1345 = -5431

function revInteger(n) {
  let original = n;
  let rev = 0;

  n = Math.abs(n);

  while (n > 0) {
    let rem = n % 10;
    rev = rev * 10 + rem;
    n = Math.floor(n / 10);
  }

  // handle signed 32 bit range
  let limit=Math.pow(2,31);
  if(rev>limit || rev<-limit) return 0;
  // handle neg no
  return original<0 ? -rev : rev; 
}
let n = -1234;
console.log(`${n} its reverse is: ${revInteger(n)}`);
