import "./Login.css";
import { useState } from "react";
import { Link } from "react-router-dom";   

function Login() {
  const [name, setName] = useState("");

  return (
  
      <div className="login-page">
      <div className="login-box">
        <h2>Login</h2>

        Username: <input
          type="text"
          placeholder="Enter Username"
          onChange={(e) => setName(e.target.value)}
          className="input"
        /><br/>
        <br/>

        Password: <input
          type="password"
          placeholder="Enter Password"
          className="input"
        /><br/>
        <br/>

        <button >Login</button><br/><br/>

        <Link to="/Signup">Signup</Link>
      </div>
    </div>

    
    
  );
}

export default Login;
