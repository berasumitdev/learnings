# episode 8 - class based component [ deep dive knoledge heavy season ** very very important for interview questions understand the core concepts]

older way we write class based component
-- deep level comonent lyfecycle 

in about us page we develop class based component


- fn component -> at the end of the day normal js function

- what is class componenet -> at the end of the day normal class based component

<!-- now write how we can write class based component -->


import React from "react"

// React.Component is a class given by react library from which it inherit some property 



class UserClassCardComponent extends React.Component{



  // render method return some jsx
  render(){


    return (
      <div className="user-card">

        
        <h2>class based component</h2>
      </div>
    )
  } 
}


export default UserClassCardComponent;


# now how we pass props in class based component

we have to create a  constructor --> this constructor will receive props

why we write super props but why ?? HW

  // construcor will recive props
  constructor(props){
    // and we have to use super props other wise through error
    super(props); // Initialize React.Component first

    console.log("cbp", props);

    //     {
    //     "name": "Sumit Bera",
    //     "location": "Kolkata",
    //     "contact": "berasumit611@gmail.com"
    // }

    // now how we can access props inside jsx --> we haveto use like this.props.name
  }




how we can do state variable in class based component

- in fn based component we do useing useHook fn given by recat 

- in class based?

note that the hook is a very new concept earlier there is no hook 

there is a old way to create state we look

-- when ever we call functional component it kind of loads the componenet / mounts the componet

-- when we call the class based comonenet - it crete new instance of that class and giving props and based placed to create hook -> 

`this.state`

it is a big object -> 
this.state{
  count:0
}

<h4>Class based state-- count: {this.state.count}</h4>


react was build like this -- know this concepts very important

if we have multiple state varible how we handle ??


thare is a slight difference in class based componenet

-- state ia a big object which contains all state varibale

this.state{
  count:0

  count2:5,
}
 

 in fn component react behind the scne use a big state varible to manage the state


 # now how we update the state varibale in class based  component

[NEVER DO THIS MISTAKE - NEVERE UPADTE STATE VARIABLE DIRECTLY ]
 this.state.count+1
 <button onClick={()=>{
          // this.state.count=this.state.count+1
        }}>click to upadte the state varibale </button>

react give a important function this.setState() ==> we can use anywhore of the class based componenet code

setState fn will take a object which will contains upadted value of state varibale


this.setState({


  count:this.state.count+1

})

when the state varibale chages- react will reender component


- if we wanto update multiple state variable --
 do it in batch if we gat a chance --> we can update this like also


 this.setState({


  count:this.state.count+1

  count2:this.state.count2+4


})


if you know the depp knoledge -- no one can challenge you


### IMPORTANT - LIFECYCLE OF CLASS BASES COMONENET 

loading/mounting component


- when class based comonent loads/mount -> first constructor call then render call


now see if parent component also a class based component -- then how it works little complex 


![alt text](image-1.png)

-- componentDidMount()
when it is called ??

class based component called -> constructor called -> render method called -> when componenet **mounted on dom** after that -> componenetDidMount called 


 --parent constructor call--
--parent render call--
--child constructor--
 --child render--
--child componentDidMount Called--
-parent componentDidMount Called--

![alt text](image-2.png)


what is the usecase of component did mount?

after component mount somthing we wanto do then we want to use it

-- make api call why? we do that 
![alt text](image-3.png)

in fn based component we use useEffect(cb,[])

in componentDidMount we call api call

// first let see if we have multiple children how compoenent lyfecycle works


it works little differnet than i thought
![alt text](image-4.png)


why componentDidMount call at end?? why behave like this 


understand component lifecycle method diagram
![alt text](image-5.png)

component mounted in two phases -

1 . render phase
2 . commit phase

why react is fast -> react has 2 phases 

mounting -> constructor called -> render called -> react updates the  DOM -> componentDidMount called


this lyfecycle happen for all child parent all component 

why previosly we observe such behaviour 

both child componentDidMount() called in single shot ? because react will that time optimized that process -> react will render batch 2 componenet render process in single shot later call componentDidMount() -- recat optimized it 

- remder phase batch together (dom manupulation is expensive)
- commit phase batch together (this phase take time )

// now see how call api in class based component


we can make the componentDidMount() function as async and there only we call api 

  async componentDidMount(){
    console.log("--parent componentDidMount Called--")


    // API CALL HERE

    const data=await fetch("https://api.github.com/users/berasumitdev")

    const json=await data.json();


    console.log("github api data:",json);


    // how we update in ui?? after api call by -- using local state variable 

    this.setState({
      githubData:json
    })
  }


  [UNDERSTAND IMPORTANT CONCEPT]


mounting cycle start->
constructor called -> render called -> html loaded with dummy data-> componet did mount called-> api call-> update State with this.setState -> mounting cycle finish 


[update cycle begin]->
-> as soon as local state variabe chgaes -> reconsilliation process started (setState trigger it )-> render methd call -> update html with upadted state value -> componentDidUpdate() call-> [update cycle end]


![alt text](image-6.png)


NOW **componentWillUnmount()**

very important 

mounting -> load in ui
unmounting -> remove from ui 


-------- NOW GO DEEP ----------------

important thing to remeber never ever compare react class based component lifecycle method to the functional component lifecycle 

dont say comonentDidMount is equal to useEffect -- it completely different


many develop donk know useEffect 

do you know 
In a functional component:

useEffect(() => {
  console.log("Effect running");
}, [count, count2]);

This means:

Run after initial render
AND
Run whenever count changes
AND
Run whenever count2 changes
in classs based how it was done ?

Class Component Equivalent

To get the same behavior, you must use:

componentDidUpdate(prevProps, prevState) {
  if (
    this.state.count !== prevState.count ||
    this.state.count2 !== prevState.count2
  ) {
    console.log("Effect running");
  }
}


# SENIOR DEVELOPER SHOULD KNOW THIS

whay this is as arry independency array [var1,var2]..

multiple dependeny 

lets dive even more 

wey we use unmmount? some people will say clean up ? 


now tell you amamzing thing that blow up your mind  

when the component removes from dom tree / unmount then it call

lot of things need to clear when leaving page (as it is single page applictaion)

though i unmoout component still the settimeout call --performnace issue




  async componentDidMount(){
    console.log("--parent componentDidMount Called--")
 this.timer=setInterval(function cb() {
   console.log("--hi sumit--");
 }, 3000);
  }

componentWillUnmount(){
   console.log("parent component will unmount call just befor component remove from ui");
}


why do we need to umpout thing? this is the saclable things - take care of every signe line of code - this makes diff sn jsn dev, 

how do we clear the interval?


use clearInterval in componenetWillUnmount() how i refrence it 

   clearInterval(this.timer) refrence using this keyword


  now we understand it very important to clear things in class based component 

  how to do samething in function based componenet useEffect


  i see after unmmout still interval call useEffect(function cb(){
console.log("!!!!!!!!!!!!api call after component mount!!!!!!!!!!!!")


setInterval(()=>{
console.log("--set interval call in fn componenet--")
},1000)

},[])

here we not clean up thigs 

how to stop?? how to clean on unmmout fn component


useEffect(function cb(){
console.log("-----------fn component useEffect called------------ ")


const timer=setInterval(()=>{
console.log("--set interval call in fn component--")
},1000)



// on component ummount phase  this fn will call

// return fn 
return ()=>{
console.log("--------useEffect return fn call--------")

clearInterval(timer)
}

},[])


console.log("---------fn render--------------")


now everything makes scnce



 2 thigs need to reserch what is super(props) whey we cant wite in useEffect async cllabck function ???