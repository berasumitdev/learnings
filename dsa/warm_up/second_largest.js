// find second largest element in an array

let arr=[-1,-3,-4,-5,-9,-22,-29,-33,0]
// always handle edge case like
// one element
let arr2=[-1]
// empty element
let arr3=[]
// duplicate value
let arr4=[10,10,20,20] // duplicate will give 20 
// fix -- && arr[i]!= fl


function secondLargest(arr){

    // handle edge case 
    if(arr.length<2 || arr.length===0) return null;

    let fl=-Infinity;
    let sl=-Infinity;

    for(let i=0;i<arr.length;i++){
        if(arr[i]>fl){
            sl=fl;
            fl=arr[i];
        }else if(arr[i]>sl && arr[i]!= fl){
            sl=arr[i];
        }
    }

    return sl;

}

console.log("2nd Largest:",secondLargest(arr4));