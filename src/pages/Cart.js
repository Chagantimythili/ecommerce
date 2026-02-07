function Cart({ cartItems = [], removeFromCart }) {
  return (
    <div style={{ width: "90%", maxWidth: "600px", margin: "30px auto" }}>
      <h2>Your Cart</h2>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        cartItems.map((item) => (
          <div
            key={item.cartId}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "10px",
              border: "1px solid #ddd",
              borderRadius: "6px",
              marginBottom: "10px",
              backgroundColor: "#f9f9f9",
            }}
          >
            <p>{item.name} - ₹{item.price}</p>

            <button
              onClick={() => removeFromCart(item.cartId)}
              style={{
                padding: "5px 10px",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                backgroundColor: "#dc3545",
                color: "white",
              }}
            >
              Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Cart;
