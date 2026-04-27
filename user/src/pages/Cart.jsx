import React, { useContext } from "react";
import { CartContext } from "../context/CartProvider";
import { NavLink, useNavigate } from "react-router-dom";

function Cart() {
  const navigate = useNavigate();
  const { state, dispatch } = useContext(CartContext);
  const items = state?.cartItems || [];

  // Constants
  const DELIVERY_CHARGE = 100;

  // Totals
  const totalItem = items.reduce((acc, item) => acc + item.quantity, 0);
  const subTotal = items.reduce((acc, item) => acc + item.quantity * item.price, 0);
  const grandTotal = subTotal + (items.length > 0 ? DELIVERY_CHARGE : 0);

  // Handlers
  const updateQuantity = (id, newQty) => {
    if (newQty < 1) return;
    dispatch({ type: "updateQuantity", payload: { id, quantity: newQty } });
  };

  const removeItem = (id) => {
    dispatch({ type: "removeFromCart", payload: id });
  };

  const createOrder = async () => {
    try {
      let res = await fetch("http://localhost:9000/api/order/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          totalAmount: grandTotal,
          subTotal,
          deliveryCharge: DELIVERY_CHARGE,
          totalItems: totalItem,
          items,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        navigate("/payment", { state: data.orderResponse });
      }
    } catch (error) {
      console.error("Order failed:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Shopping Bag</h1>

        {items.length > 0 ? (
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left: Cart Items List */}
            <div className="flex-1 space-y-4">
              {items.map((cart) => (
                <div
                  key={cart._id}
                  className="bg-white rounded-2xl border border-gray-100 p-4 flex gap-6 items-center shadow-sm"
                >
                  <img
                    className="h-28 w-28 object-cover rounded-xl bg-gray-100"
                    src={`http://localhost:9000/images/${cart?.productImage}`}
                    alt={cart.title}
                  />

                  <div className="flex-1">
                    <div className="flex justify-between">
                      <h2 className="text-lg font-bold text-gray-800">{cart.title}</h2>
                      <button 
                        onClick={() => removeItem(cart._id)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                    
                    <p className="text-amber-600 font-semibold mt-1">Rs. {cart.price}</p>

                    <div className="flex items-center justify-between mt-4">
                      {/* Dynamic Quantity Selector */}
                      <div className="flex items-center border rounded-lg bg-gray-50">
                        <button 
                          onClick={() => updateQuantity(cart._id, cart.quantity - 1)}
                          className="px-3 py-1 hover:bg-gray-200 transition text-lg"
                        >-</button>
                        <span className="px-4 font-medium">{cart.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(cart._id, cart.quantity + 1)}
                          className="px-3 py-1 hover:bg-gray-200 transition text-lg"
                        >+</button>
                      </div>
                      <span className="font-bold text-gray-700">
                        Rs. {cart.price * cart.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right: Order Summary Section */}
            <div className="w-full lg:w-96">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-8">
                <h2 className="text-xl font-bold text-gray-800 mb-6">Order Summary</h2>

                <div className="space-y-4 text-gray-600">
                  <div className="flex justify-between">
                    <span>Subtotal ({totalItem} items)</span>
                    <span>Rs. {subTotal}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Delivery Fee</span>
                    <span className="text-green-600 font-medium">Rs. {DELIVERY_CHARGE}</span>
                  </div>
                  <div className="border-t pt-4 flex justify-between">
                    <span className="text-lg font-bold text-gray-900">Total</span>
                    <span className="text-xl font-bold text-amber-600">
                      Rs. {grandTotal}
                    </span>
                  </div>
                </div>

                <button
                  onClick={createOrder}
                  className="mt-8 w-full bg-gray-900 hover:bg-black text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-gray-200 transition-all active:scale-95"
                >
                  Checkout Now
                </button>
                
                <p className="text-center text-xs text-gray-400 mt-4 uppercase tracking-widest">
                  Secure Checkout
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-dashed border-gray-200">
            <div className="text-6xl mb-4">🛒</div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h1>
            <p className="text-gray-500 mb-8">Looks like you haven't added anything to your cart yet.</p>
            <NavLink
              to="/menu"
              className="inline-block bg-amber-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-amber-700 transition shadow-lg shadow-amber-100"
            >
              Start Shopping
            </NavLink>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;