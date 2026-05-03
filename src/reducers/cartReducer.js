import { ADD_TO_CART, REMOVE_FROM_CART, CLEAR_CART, INCREMENT_QTY, DECREMENT_QTY } from "./Actions/cartAction";

export const cartReducer = (state, action) => {
    console.log("action", action)
    switch (action.type) {
        case ADD_TO_CART: {
            const existingItem = state.cartItems.find(
                (item) => item.id === action.payload.id
            );

            if (existingItem) {
                return {
                    ...state,
                    cartItems: state.cartItems.map((item) =>
                        item.id === action.payload.id
                            ? { ...item, qty: item.qty + 1 }
                            : item
                    ),
                };
            }

            // 👉 agar new item hai
            return {
                ...state,
                cartItems: [
                    ...state.cartItems,
                    { ...action.payload, qty: 1 },
                ],
            };
        }
        case REMOVE_FROM_CART:
            return {
                ...state,
                cartItems: state.cartItems.filter((item) => { return item.id !== action.payload })
            };
        case CLEAR_CART:
            return {
                ...state,
                cartItems: []
            };
        case INCREMENT_QTY:
            return {
                ...state,
                cartItems: state.cartItems.map((item) => {
                    if (item.id === action.payload) {
                        console.log("incrementing qty for item");
                        return { ...item, qty: item.qty + 1 }
                    }
                    return item;
                })
            };
        case DECREMENT_QTY:
            return {
                ...state,
                cartItems: state.cartItems.map((item) => {
                    if (item.id === action.payload) {
                        return { ...item, qty: item.qty > 1 ? item.qty - 1 : 1 }
                    }
                    return item;
                })
            };

        default:
            return state;
    }
}