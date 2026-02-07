import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";


function App() {

  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart([...cart, { ...item, cartId: Date.now() }]);
  };

  const removeFromCart = (cartId) => {
    setCart(cart.filter((item) => item.cartId !== cartId));
  };

  return (
    <>
      <h1>Welcome to E-Commerce Platform</h1>

      <Navbar />

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/orders" element={<Orders />} />


        <Route
          path="/product"
          element={<Product addToCart={addToCart} />}
        />

        <Route
          path="/cart"
          element={<Cart cartItems={cart} removeFromCart={removeFromCart} />}
        />
      </Routes>
    </>
  );
}

export default App;
