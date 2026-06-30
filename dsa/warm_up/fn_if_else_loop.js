// person eleigible for vote 
function isElegeibleForVote(age) {
    if (age < 1) {
        console.log("INvalid Input")
        return false
    }
    else return age >= 18;
}


console.log("Person1 age 22", isElegeibleForVote(22))
console.log("Person3 age -27", isElegeibleForVote(-27))
console.log("Person2 age 10", isElegeibleForVote(10))



// even odd
const check=(no)=>(no%2===0?"EVEN":"ODD");

console.log("2:",check(2))
console.log("-18:",check(-18))
console.log("19:",check(19))
console.log("22:",check(22))
