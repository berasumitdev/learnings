import React,{ useState } from "react";
import User from "./User"
import UserClassCardComponent from "./UserClassCardComponent";

const About = () => {

  // see component will unMount lyfecycle 

  const [show,setShow]=useState(false);

  const [show2, setShow2] = useState(false);



  return (
    <div className="about-component">
      <h2>----------about page----------</h2>

      {/* functional component */}
      {/* <User
        name="Sumit Bera"
        location="Kolkata"
        contact="berasumit611@gmail.com"
      /> */}

      <button onClick={() => setShow2(!show2)}>
        Mount/unMount fn component
      </button>

      {show2 && (
        <User
          name="Sumit Bera"
          location="Kolkata"
          contact="berasumit611@gmail.com"
        />
      )}
      {/* class based component */}

      {/* <UserClassCardComponent
        name={"Sumit Bera"}
        location="Kolkata"
        contact="berasumit611@gmail.com"
      /> */}

      <button onClick={() => setShow(!show)}>
        Mount/unMount class component
      </button>

      {show && <UserClassCardComponent />}
    </div>
  );
};

export default About;
