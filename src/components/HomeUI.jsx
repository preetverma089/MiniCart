import React from "react";
import "./HomeUI.css";
import CartIcon from "./CartIcon";

const HomeUI = React.memo(({ products, addToCart }) => {
  return (
    <>
      <CartIcon />
      <div className="product-grid">
        {products &&
          products.map((item) => (
            <article key={item.id} className="product-card">
              <img
                src={item.image}
                alt={item.title}
                className="product-image"
                loading="lazy"
              />
              <div className="product-body">
                <h3 className="product-title">{item.title}</h3>
                <p className="product-category">{item.category}</p>
                <p className="product-desc">{item.description ?? item.title}</p>
                <div className="product-meta">
                  <span className="price">
                    ${Number(item.price).toFixed(2)}
                  </span>
                  <span className="rating">⭐ {item.rating?.rate ?? "—"}</span>
                  <span className="count">({item.rating?.count ?? 0})</span>
                </div>
                <button className="add-btn" onClick={() => addToCart(item)}>
                  Add to cart
                </button>
              </div>
            </article>
          ))}
      </div>
    </>
  );
});

export default HomeUI;
