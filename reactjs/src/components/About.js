import React,{ useState } from "react";
import User from "./User"
import UserClassCardComponent from "./UserClassCardComponent";

const About = () => {

  // see component will unMount lyfecycle 

  const [show,setShow]=useState(false);


  return (
    <div className="about-component">
      <h2>----------about page----------</h2>

      {/* functional component */}
      <User
        name="Sumit Bera"
        location="Kolkata"
        contact="berasumit611@gmail.com"
      />

      {/* class based component */}

      <UserClassCardComponent
        name={"Sumit Bera"}
        location="Kolkata"
        contact="berasumit611@gmail.com"
      />


      <button onClick={()=>show===true?setShow(false):setShow(true)}>Mount/unMount component</button>

      {show && <UserClassCardComponent/>}
    </div>
  );
};

export default About;
