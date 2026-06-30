// selection sort

let arr = [28, 26, 20, 0, 30, 12, 8, 67]; // n=8

function swap(arr,i,min){
  let temp=arr[i];
  arr[i]=arr[min];
  arr[min]=temp;
}

function selection_sort(a) {
  let n = a.length;
  // sorted
  for (let i = 0; i < n - 1; i++) {

    let min=i;
    // un-sorted
    for (let j = i + 1; j < n; j++) {
      if(a[j]<a[min]){
        min=j; // find new min position
      }
    }

    if(i!=min){
      swap(a,i,min);
    }
  }

  return a;
}

console.log("before sort:", arr);

let sorted_arr = selection_sort(arr);

console.log("after sort:",sorted_arr);
