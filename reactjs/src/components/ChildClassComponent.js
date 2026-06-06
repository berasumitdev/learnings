
import React from "react"

class ChildClassComponent extends React.Component {
  constructor(props) {
    super(props);

    console.log("--child constructor-- ",this.props.text);
  }

  componentDidMount() {
    console.log("--child componentDidMount Called-- ",this.props.text);
  }

  render() {
    console.log("--child render-- ",this.props.text);

    return (
      <div style={{ background: "#000000" }}>
        <h2 style={{ color: "#ffffff" }}>child class based component</h2>

        <h3 style={{ color: "#ffffff" }}>props:{this.props.text}</h3>
      </div>
    );
  }
}


export default ChildClassComponent;