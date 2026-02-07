import React from "react";
import "./Orders.css";

function Orders() {
 
  const orders = [
    { id: 1, name: "Mobile Phone", price: 499 },
    { id: 2, name: "Laptop", price: 899 },
    { id: 3, name: "Headphones", price: 299 }
  ];

  return (
    <div className="orders-container">
      <h2>Your Orders</h2>

      {orders.length === 0 ? (
        <p className="no-orders">No orders placed yet.</p>
      ) : (
        orders.map((item) => (
          <div className="order-item" key={item.id}>
            <div>
              <h4>{item.name}</h4>
              <p>Price: ₹{item.price}</p>
            </div>
            <span className="order-status"> Delivered</span>
          </div>
        ))
      )}
    </div>
  );
}

export default Orders;
