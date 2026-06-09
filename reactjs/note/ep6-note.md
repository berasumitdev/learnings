ep 6

-- few concepts

monoith and microservice architecture

- separion of concerrn
- single responsilbility principle

monolith -> if we change anything we haveto rebuild whole project

micorservices talk to each other

ui service email service api service auth service

how thay talk to each other?

how they are deployed

microservice written in different language !
depends on use case, situation

api diff port

react has fastest render cycle

best practice until api response not come show a shimmer ui

- now we talk about useEffect utility fn given by react developers

-- useEffect take 2 argument

1. is callback function
2. dependency array
   useEffect(function cb(){

},[])

[IMPORTANT TO NOTE]
when callback fn will be called ->

step 1 --> first componenet is render
then
step 2--> after the component is rendered the callback will called 

we call api in useEffect

// untill api response does it good practice to show loading spinner ui

no not good way -> latest standart pratice -> shimmetr ui

--> it mimic origininal ui

--> fake card

loads->render->apicall->re-render


conditional rendering

// next feat is login ,logout button to understand state varible indpeth


  let btnNam="Login" 
  return (
    <div className="header">
      <div className="logo">
        {" "}
        <img src={logo} alt="logo" />
      </div>

      <div className="nav-items">
        <ul>
          <li>About us</li>
          <li>Cart</li>
          <button onClick={()=>{
            btnNam="Logout"
            console.log(btnNam)
          }}>{btnNam}</button>
        </ul>
      </div>
    </div>
  );
};


export default Header on click we wnato upadte on click local varibale chage but ui not change - here state variable come to work 


if we use local js varible -> react has no idea varibable is cahe or not , but sor state varible recat track if any state varible chage react rerender the componet with updated value (most imoortant concept)

const arr=useState("Login")

const[btnName,setBtnName]=arr; whay and how const varible updated??


[important vvi]

how it works do you know? initially state variable set with a value when we cal set_statevaribel function it call the whole function with new instance of state_varibale value 

so previous instance id different with new instance 

it will track only btn only change diff algrothm only thta part ui change


// now build the search functionality

// importannt

   <input type="text" placeholder="Search restaurants..." value={searchText} /> serchText is bind with avrible  

   so we use onChage 

          {/* get the value */}
          <input type="text" placeholder="Search restaurants..." value={searchText}  onChange={(e)=>{
            console.log(e);

            console.log("text",searchText)

            setSearchText(e.target.value)
          }}/>


Run effect only once
after initial mount

Excellent question. This is where people start understanding the **React render cycle**.

You noticed:

> When I type in input, `Body` rerenders.
> Why is `fetchData()` not called again?

---

# What Happens When You Type

```jsx id="w9b1kq"
setSearchText(e.target.value)
```

This updates state.

React does:

```text
State changed
    ↓
Body component reruns
    ↓
New JSX generated
    ↓
UI updated
```

So yes:

```js id="v3e7mp"
console.log("body render called")
```

runs every keystroke.

---

# Then Why Doesn't API Run Again?

Because of:

```jsx id="e2c8ra"
useEffect(() => {
  fetchData();
}, []);
```

Look carefully:

```js id="z4n6ty"
[]
```

This dependency array means:

```text
Run effect only once
after initial mount
```

---

# Timeline

### First Render

```text
Body()
 ↓
JSX returned
 ↓
Screen painted
 ↓
useEffect runs
 ↓
fetchData()
```

---

### Typing "p"

```text
setSearchText("p")
 ↓
Body() reruns
 ↓
JSX rerenders
```

Now React checks:

```js id="m7q2ua"
[]
```

Has anything in dependency array changed?

```text
No
```

So:

```text
fetchData NOT called
```

---

# If You Did This

```jsx id="a8s5rn"
useEffect(() => {
  fetchData();
});
```

No dependency array.

Then:

```text
Render
 ↓
Effect
 ↓
Render
 ↓
Effect
 ↓
Render
 ↓
Effect
```

Every render.

Typing would trigger API again and again.

---

# If You Did This

```jsx id="t6k9vw"
useEffect(() => {
  fetchData();
}, [searchText]);
```

Now React watches:

```js id="r4c7mx"
searchText
```

Whenever searchText changes:

```text
Type p
 ↓
Effect runs

Type pi
 ↓
Effect runs

Type piz
 ↓
Effect runs
```

API called every keystroke.

---

# React Mental Model

Think of `useEffect` as:

```text
"Run this callback
when these dependencies change"
```

---

# Dependency Array Cheatsheet

### Run once

```jsx id="h8y3qn"
useEffect(() => {
}, []);
```

---

### Run every render

```jsx id="k2m6pz"
useEffect(() => {
});
```

---

### Run when specific value changes

```jsx id="j5t9bc"
useEffect(() => {
}, [searchText]);
```

---

# Another Important Thing

You currently have:

```js id="n7v4qa"
let resList;
```

inside component.

After every rerender:

```text
Body()
 ↓
let resList;
```

becomes undefined again.

This is why later you'll keep:

```jsx id="u3w8fr"
const [allRestaurants, setAllRestaurants] = useState([]);
const [filteredRestaurants, setFilteredRestaurants] = useState([]);
```

instead of local variables.

---

# Interview Question

## Why doesn't API call again when state changes?

Because `useEffect` has an empty dependency array:

```jsx id="p4z7xd"
[]
```

which tells React to run the effect only once after the component mounts. State updates rerender the component, but they do not rerun that effect.



whole body componet rerendr on each key presss


dont telel react is faster due to vartauld dom no my from reconsiliation fiber alogrithom dom manupulation efficient



// search filter

    const filteredData =  filterResList.filter(function cb(res) {
              return res.info.name.toLowerCase().includes(searchText.toLowerCase());
            });

            still bug if not fount show shimmer ui only 

            bug: serch will work only aftre filer over there filer reslist dta ais updated !!!!

            how to fix:

            create another varibale for only for filer 


            Final Architecture
listOfRestaurants
      ↓
  source of truth

filteredRestaurants
      ↓
search/filter result

UI
      ↓
renders filteredRestaurants

[remmebr the above approch]

still bug shoe shimmer uiif not found nay data in search use loding state



untill clear work

<button
          onClick={() => {
            // setFilteredRestaurants(listOfRestaurants);
            setSearchText("");
            setFilteredRestaurants(listOfRestaurants);
          }}
        >
          clear filter
        </button>
clear the filetr properly


life lession code slow -> dont hurryup thing --> coding slow helpo aksaiy saini--> alwws ask why we wrie how it works