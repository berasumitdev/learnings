import { useRouteError } from "react-router-dom";

export default function Error() {

  const error=useRouteError();

  console.log("from hook",error.error.message)


  return (
    <div className="error-page">
      <img
        src="https://cataas.com/cat"
        alt="Confused Cat"
        className="error-cat"
      />

      <h1>404 🐱</h1>

      <h2>Meow... Page Not Found!</h2>

      <p>The page you're looking for escaped like a cat at bath time.</p>

      <p>Meanwhile, this cat is judging your URL choices. 😼</p>

      <a href="/">🏠 Take me Home</a>
    </div>
  );
}
