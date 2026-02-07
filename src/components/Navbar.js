import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css"
function Navbar({ onSelect }) {
  return (
    <nav>
      <ul>
        <li><Link to="/Product">Product</Link></li>
        <li><Link to="/Orders">Orders</Link></li>
        <li><Link to="/Cart">Cart</Link></li>
        <li><Link to="/Login">Login</Link></li>
        <li><Link to="/Signup">Signup</Link></li>
      </ul>

    </nav>
  );
}

export default Navbar;
