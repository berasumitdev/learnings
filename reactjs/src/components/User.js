import { useEffect, useState } from "react";


export default function user(props){
  const { name, location, contact } = props;

  // how to handle state variable in react

  // const e=useState(1);
  // console.log("state->",e) => [1,f]

   let [count, setCount] = useState(1);

  //  if we have multiple state varible how we handle ??
const [count2]=useState(6);


useEffect(function cb(){
console.log("-----------fn component useEffect called------------ ")


const timer=setInterval(()=>{
console.log("--set interval call in fn component--")
},1000)



// on component ummount this fn will call

// return fn 
return ()=>{
console.log("--------useEffect return fn call--------")

clearInterval(timer)
}

},[])


console.log("---------fn render--------------")

  return (
    <div className="user-card">
      <h2 className="user-title">User Card</h2>

      <h4>count: {count}</h4>
      <h4>count 2: {count2}</h4>

      <button
        onClick={function cb() {
          // count++; // never mutate state varible 

          // setCount(count);

          setCount(count + 1);
        }}
      >
        click
      </button>

      <ul className="user-list">
        <li className="user-item">
          <strong className="user-label">Name:</strong> {name}
        </li>
        <li className="user-item">
          <strong className="user-label">Location:</strong> {location}
        </li>
        <li className="user-item">
          <strong className="user-label">Contact:</strong> {contact}
        </li>
      </ul>
    </div>
  );
}