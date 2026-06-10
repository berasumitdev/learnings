import React, { useEffect } from "react"
import ChildClassComponent from "./ChildClassComponent";
import UserContext from "../utils/UserContext";

// React.Component is a class given by react library from which it inherit some property 



class UserClassCardComponent extends React.Component{


  // construcor will recive props
  constructor(props){

    console.log("--parent constructor call--");
    // and we have to use super props other wise through error
    super(props); // Initialize React.Component first

    console.log("cbp", props);

    //     {
    //     "name": "Sumit Bera",
    //     "location": "Kolkata",
    //     "contact": "berasumit611@gmail.com"
    // }

    // now how we can access props inside jsx --> we haveto use like this.props.name



    // now see how we create state varibale in class based componenet 

    this.state={
count:10,



// if we have multiple state varible how we handle ??

count2:5,

githubData:null,
    }
  }

  async componentDidMount(){


    console.log("--parent componentDidMount Called--")

    // 1. Set the timer immediately (Sync)
  this.timer = setInterval(function cb() {
    console.log("--hi sumit--");
  }, 3000);


    // API CALL HERE

    const data=await fetch("https://api.github.com/users/berasumitdev")

    const json=await data.json();


    console.log("github api data:",json);


    // how we update in ui?? after api call by -- using local state variable 

    this.setState({
      githubData:json
    })



  }

componentDidUpdate(){
  console.log("parent component did update call when update cycle complete",)
}


componentWillUnmount(){
   console.log("parent component will unmount call just befor component remove from ui");


   clearInterval(this.timer)
}

  // render method return some jsx
  render(){

    console.log("--parent render call--");

    console.log("api-data",this.state.githubData)


    return (
      <div className="user-card">
        <div>
          Logged in user from context:

          <UserContext.Consumer>
            {
              (context_data)=>{
                console.log("context consumer data",context_data)
              
                return <h1>{context_data.loggedInUser}</h1>;
              }
            }
          </UserContext.Consumer>
        </div>
        <h2 className="user-title">Class Based User Card</h2>

        <h4>Class based state-- count: {this.state.count}</h4>

        <h4>Class based state-- count 2: {this.state.count2}</h4>

        <button
          onClick={() => {
            // this.state.count=this.state.count+1

            this.setState({
              count: this.state.count + 1,
            });
          }}
        >
          click to upadte the state varibale{" "}
        </button>

        <ul className="user-list">
          <li className="user-item">
            <strong className="user-label">Name:</strong> {this.props.name}
          </li>
          <li className="user-item">
            <strong className="user-label">Location:</strong>{" "}
            {this.props.location}
          </li>
          <li className="user-item">
            <strong className="user-label">Contact:</strong>{" "}
            {this.props.contact}
          </li>
        </ul>

        {/* see api fetch data */}

        <div className="user-card">
          <h4>{this.state.githubData?.name}</h4>
          <img src={this.state.githubData?.avatar_url} />
        </div>

        {/* call child class */}

        <ChildClassComponent text="children 1" />

        <ChildClassComponent text="children 2" />
      </div>
    );
  } 
}


export default UserClassCardComponent;