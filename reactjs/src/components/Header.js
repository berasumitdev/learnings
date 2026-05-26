import logo from "../../asset/download.jpeg"
export const Header = () => {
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
        </ul>
      </div>
    </div>
  );
};
