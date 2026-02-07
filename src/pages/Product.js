import { useState } from "react";
import products from "../Data/dataproduct";
import "./Product.css";

function Product({ addToCart }) {   
  const [category, setCategory] = useState("All");

  const filteredProducts =
    category === "All"
      ? products
      : products.filter((item) => item.category === category);

  return (
    <div className="product-page">
      <h2>Products List</h2>

   
      <div className="category-buttons">
        <button onClick={() => setCategory("All")}>All</button>
        <button onClick={() => setCategory("Mobiles")}>Mobiles</button>
        <button onClick={() => setCategory("Electronics")}>Electronics</button>
        <button onClick={() => setCategory("Home Appliances")}>Home Appliances</button>
      </div>

   
      <div className="product-list">
        {filteredProducts.map((item) => (
          <div className="product-item" key={item.id}>
            <img src={item.img} alt={item.name} />
            <div className="details">
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>

           
              <button onClick={() => addToCart(item)}>
                Add to Cart
              </button>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Product;
