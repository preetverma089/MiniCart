import { Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/cart/cartProvider";
import "./App.css";
import { lazy, Suspense } from "react";

const Home = lazy(() => import("./pages/Home"));
const Cart = lazy(() => import("./pages/Cart"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CartProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/productDetail" element={<ProductDetail />} />
        </Routes>
      </CartProvider>
    </Suspense>
  );
}

export default App;
