let arr = [4, 1,5];

function secondLargestNo(arr) {
  if (arr.length <= 1) return s_max;
  
  let max = arr[0];
  let s_max = arr[1];

  for (let i = 0; i < arr.length; i++) {
   
    if(s_max>arr[i]){
      let temp=max;
      max=s_max;
      s_max=temp;
      console.log(max,s_max);
    }
  }

  return s_max;
}

console.log("2nd largest no in array:", secondLargestNo(arr));
