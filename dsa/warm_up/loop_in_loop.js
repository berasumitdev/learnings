"use strict";

function loopInsideLoop(ol,il){
for(let i=1;i<=ol;i++){
    for(let j=1;j<=il;j++){
        console.log("i="+i+" "+"j="+j)
    }
}
}

loopInsideLoop(3,5);

// another
console.log("-----------------") 

function loopInsideLoop2(){
for(let i=0;i<3;i++){
    for(let j=i;j>0;j--){
        console.log("i="+i+" "+"j="+j)
    }
}
}

loopInsideLoop2();

