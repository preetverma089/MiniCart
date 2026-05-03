import { useReducer, useEffect } from "react";
import { cartContext } from "./cartContext";
import { cartReducer } from "../../reducers/cartReducer";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import {
  ADD_TO_CART,
  CLEAR_CART,
  DECREMENT_QTY,
  INCREMENT_QTY,
  REMOVE_FROM_CART,
} from "../../reducers/Actions/cartAction";

// const initialState = {
//   cartItems: [],
// };
export const CartProvider = ({ children }) => {
  const [storedCart, setStoredCart] = useLocalStorage("cart", []);

  const initialState = {
    cartItems: storedCart,
  };
  const [cartState, cartDispatch] = useReducer(cartReducer, initialState);
  useEffect(() => {
    setStoredCart(cartState.cartItems);
  }, [cartState.cartItems]);
  const addToCart = (item) => {
    cartDispatch({ type: ADD_TO_CART, payload: item });
  };
  const removeFromCart = (item) => {
    cartDispatch({ type: REMOVE_FROM_CART, payload: item });
  };
  const clearCart = () => {
    cartDispatch({ type: CLEAR_CART });
  };
  const incrementQty = (item) => {
    cartDispatch({ type: INCREMENT_QTY, payload: item });
  };
  const decrementQty = (item) => {
    cartDispatch({ type: DECREMENT_QTY, payload: item });
  };
  return (
    <cartContext.Provider
      value={{
        cartItems: cartState.cartItems,
        addToCart,
        removeFromCart,
        clearCart,
        incrementQty,
        decrementQty,
      }}
    >
      {children}
    </cartContext.Provider>
  );
};
