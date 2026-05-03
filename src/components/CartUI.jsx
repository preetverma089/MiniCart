import React from "react";
import "./CartUI.css";

const CartUI = ({
  cart = [],
  removeFromCart,
  incrementQty,
  decrementQty,
  clearCart,
}) => {
  const totalCount = cart.reduce((s, i) => s + (i.qty || 1), 0);
  const subtotal = cart.reduce((s, i) => s + (i.price || 0) * (i.qty || 1), 0);

  return (
    <div className="cart-screen">
      <header className="cart-header">
        <div style={{ width: 66 }} />
        <h2 className="cart-title">Your Cart</h2>
        <div className="spacer" />
        <button
          className="clear-btn"
          onClick={() => clearCart()}
          disabled={!cart.length}
          aria-label="Clear cart"
        >
          Clear
        </button>
      </header>

      <main className="cart-body">
        {cart.length === 0 ? (
          <div className="empty">Your cart is empty.</div>
        ) : (
          <ul className="cart-list">
            {cart.map((item) => (
              <li key={item.id} className="cart-item">
                <img src={item.image} alt={item.title} className="item-img" />
                <div className="item-body">
                  <div className="item-top">
                    <h3 className="item-title">{item.title}</h3>
                    <button
                      className="del-btn"
                      aria-label={`Remove ${item.title}`}
                      onClick={() => removeFromCart(item.id)}
                    >
                      🗑
                    </button>
                  </div>

                  <p className="item-price">${Number(item.price).toFixed(2)}</p>

                  <div className="qty-row">
                    <button
                      className="qty-btn"
                      aria-label="Decrease quantity"
                      onClick={() => decrementQty(item.id)}
                    >
                      −
                    </button>

                    <span className="qty">{item.qty || 1}</span>

                    <button
                      className="qty-btn"
                      aria-label="Increase quantity"
                      onClick={() => incrementQty(item.id)}
                    >
                      +
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>

      <footer className="cart-footer">
        <div className="summary">
          <span>{totalCount} item(s)</span>
          <strong>${Number(subtotal).toFixed(2)}</strong>
        </div>
        <button
          className="checkout-btn"
          disabled={!cart.length}
          onClick={() => alert("Checkout not implemented")}
        >
          Checkout
        </button>
      </footer>
    </div>
  );
};

export default CartUI;
