import React, { useContext } from "react";
import { cartContext } from "../context/cart/cartContext";
import CartUI from "../components/CartUI";
const Cart = () => {
  const { cartItems, removeFromCart, clearCart, incrementQty, decrementQty } =
    useContext(cartContext);
  return (
    <CartUI
      cart={cartItems}
      removeFromCart={removeFromCart}
      incrementQty={incrementQty}
      decrementQty={decrementQty}
      clearCart={clearCart}
    />
  );
};

export default Cart;
