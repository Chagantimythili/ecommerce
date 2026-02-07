import CartItem from "./Cartitem";

function Cart({ cartItems = [], removeFromCart }) {
  return (
    <div style={{ width: "90%", maxWidth: "600px", margin: "30px auto" }}>
      <h2>Your Cart</h2>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        cartItems.map((item) => (
          <CartItem
            key={item.cartId}            // use cartId as key
            item={item}
            removeFromCart={removeFromCart}
          />
        ))
      )}
    </div>
  );
}

export default Cart;
