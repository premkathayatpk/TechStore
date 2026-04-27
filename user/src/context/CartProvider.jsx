import { createContext, useEffect, useReducer, useContext } from "react";
import { AuthContext } from "./AuthProvider"; // Import your AuthContext

export const CartContext = createContext();

const getData = (userId) => {
  if (!userId) return [];
  // Use a unique key per user: e.g., "cartItem_user123"
  let res = localStorage.getItem(`cartItem_${userId}`);
  return res ? JSON.parse(res) : [];
};

const cartReducer = (state, action) => {
  switch (action.type) {
    // New case to switch carts when user changes
    case "setUserCart": {
      return {
        ...state,
        cartItems: action.payload,
      };
    }

    case "addToCart": {
      const isExist = state.cartItems.find(
        (item) => item._id === action.payload._id
      );

      if (isExist) {
        return {
          ...state,
          cartItems: state.cartItems.map((item) =>
            item._id === action.payload._id
              ? { ...item, quantity: item.quantity + (action.payload.quantity || 1) }
              : item
          ),
        };
      } else {
        return {
          ...state,
          cartItems: [...state.cartItems, action.payload],
        };
      }
    }

    case "updateQuantity": {
      return {
        ...state,
        cartItems: state.cartItems.map((item) =>
          item._id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        ),
      };
    }

    case "removeFromCart": {
      return {
        ...state,
        cartItems: state.cartItems.filter((item) => item._id !== action.payload),
      };
    }

    case "clear": {
      return {
        ...state,
        cartItems: [],
      };
    }

    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  // 1. Access the logged-in user from AuthContext
  const { user } = useContext(AuthContext);
  const userId = user?._id || user?.id; 

  const [state, dispatch] = useReducer(cartReducer, { cartItems: [] });

  // 2. Load the specific user's cart when the user logs in/changes
  useEffect(() => {
    if (userId) {
      const userCart = getData(userId);
      dispatch({ type: "setUserCart", payload: userCart });
    } else {
      // Clear state if no user is logged in
      dispatch({ type: "clear" });
    }
  }, [userId]);

  // 3. Sync with LocalStorage using the unique User ID key
  useEffect(() => {
    if (userId) {
      localStorage.setItem(`cartItem_${userId}`, JSON.stringify(state.cartItems));
    }
  }, [state.cartItems, userId]);

  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};