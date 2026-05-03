import React, { useContext } from "react";
import useGetCall from "../hooks/useGetHook";
import HomeUI from "../components/HomeUI";
import { cartContext } from "../context/cart/cartContext";
const Home = () => {
  const { data, loading, error } = useGetCall(
    "https://fakestoreapi.com/products",
  );
  console.log("product data", data);
  const { addToCart } = useContext(cartContext);
  return (
    <>
      {loading && <h1> Data fetching</h1>}
      {error && <h1> {error}</h1>}
      {data && data.length > 0 && (
        <HomeUI products={data} addToCart={addToCart} />
      )}
    </>
  );
};

export default Home;
