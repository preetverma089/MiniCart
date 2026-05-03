import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { cartContext } from "../context/cart/cartContext";
import "./CartIcon.css";

const CartIcon = () => {
  const { totalCount, cartItems } = useContext(cartContext);
  console.log("total count in cart icon", totalCount);
  console.log("cart items in cart icon", cartItems);
  const navigate = useNavigate();

  if (!cartItems || cartItems.length <= 0) return null;

  return (
    <button
      className="mini-cart-icon"
      aria-label="Open cart"
      onClick={() => navigate("/cart")}
    >
      <svg className="cart-svg" viewBox="0 0 24 24" width="20" height="20">
        <path
          d="M7 4h-2l-1 2h2l2.6 9.5a2 2 0 0 0 1.95 1.5h7.9v-2h-7.9l-.3-1h6.5a1 1 0 0 0 .97-.76L21 6H6"
          fill="currentColor"
        />
      </svg>
      <span className="cart-badge">{cartItems.length}</span>
    </button>
  );
};

export default CartIcon;
