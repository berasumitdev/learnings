// check palindrome
// edge case 
//  121 == 121 true
// -121 == 121- false

function checkPalindrome(x){

  // handle neg no 
  if(x<0) return false;

  let original=x;
  let reverse=0;

  while(x>0){
    let rem=x%10;
    reverse=reverse*10+rem;
    x=Math.floor(x/10);
  }
  return reverse===original?true:false
}

console.log("IS PALINDROME:",checkPalindrome(121));