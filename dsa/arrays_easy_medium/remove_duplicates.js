// Input: nums = [1, 1, 2];
// Output: (2, (nums = [1, 2, _]));

// Input: nums = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4];
// Output: (5, (nums = [0, 1, 2, 3, 4, _, _, _, _, _]));

function removeDuplicates(arr){

  let k=1;

  if(arr.length<=0){
    k=0;
    return k;
  }
  
  for(let i=0;i<arr.length;i++){
    // check duplicate and shift
    if(arr[i]>arr[k]){
      k++; // increase index
      arr[k]=arr[i];
    }
  }

  console.log(arr)
  return k;
}

// let arr = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4];
let arr = [];

console.log("total unique val:",removeDuplicates(arr))