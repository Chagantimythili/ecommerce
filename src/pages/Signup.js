import { Link } from "react-router-dom";
import "./Signup.css";

function Signup() {
  return (
    <div>
      <h1>Signup Page</h1>
      
      <form>
        <div>
          Name: <input type="text" placeholder="Enter your name" />
        </div>
        <br />

        <div>
          Email: <input type="email" placeholder="Enter your email" />
        </div>
        <br />

        <div>
          Password: <input type="password" placeholder="Enter your password" />
        </div>
        <br />

        <div>
          Phone Number: <input type="tel" placeholder="Enter your phone number" />
        </div>
        <br />

        <button>Signup</button><br/>

        <p>
          <Link to="/Product">Products</Link>
        </p>
      </form>
    </div>
  );
}

export default Signup;
