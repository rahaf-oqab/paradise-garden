
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  removeItem,
  updateQuantity
} from "../CartSlice";

function CartItem() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div>
      <nav>
        <a href="/">Home</a> |
        <a href="/plants"> Plants</a> |
        <a href="/cart"> Cart</a>
      </nav>

      <h1>Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        cartItems.map((item) => (
          <div key={item.id}>
            <img
              src={`https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=150`}
              alt={item.name}
              width="100"
            />

            <h3>{item.name}</h3>
            <p>Unit Price: ${item.price}</p>
            <p>
              Item Total: $
              {(item.price * item.quantity).toFixed(2)}
            </p>

            <button
              onClick={() =>
                dispatch(
                  updateQuantity({
                    id: item.id,
                    quantity: item.quantity + 1
                  })
                )
              }
            >
              +
            </button>

            <span> {item.quantity} </span>

            <button
              disabled={item.quantity <= 1}
              onClick={() =>
                dispatch(
                  updateQuantity({
                    id: item.id,
                    quantity: item.quantity - 1
                  })
                )
              }
            >
              -
            </button>

            <button
              onClick={() => dispatch(removeItem(item.id))}
            >
              Remove
            </button>
          </div>
        ))
      )}

      <h2>Grand Total: ${total.toFixed(2)}</h2>

      <button onClick={() => alert("Coming Soon!")}>
        Checkout
      </button>

      <button onClick={() => window.location.href = "/plants"}>
        Continue Shopping
      </button>
    </div>
  );
}

export default CartItem;
