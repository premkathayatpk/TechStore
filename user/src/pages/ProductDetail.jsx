import { useContext, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom"; // Added useNavigate
import { CartContext } from "../context/CartProvider";
import { AuthContext } from "../context/AuthProvider"; // Added AuthContext

function ProductDetail() {
  const { state: item } = useLocation();
  const navigate = useNavigate(); // Initialize navigate

  // Access user from AuthContext and cart state/dispatch from CartContext
  const { user } = useContext(AuthContext);
  const { state: cartState, dispatch } = useContext(CartContext);
  
  const [quantity, setQuantity] = useState(1);

  if (!item) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h1 className="text-xl font-semibold text-gray-500">Product not found.</h1>
      </div>
    );
  }

  const increment = () => setQuantity((prev) => prev + 1);
  const decrement = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const handleAddToCart = () => {
    // --- 1. LOGIN CHECK ---
    if (!user) {
      alert("Please login to add items to your cart.");
      navigate("/login");
      return; // Stop execution
    }

    // --- 2. DUPLICATE CHECK ---
    const isAlreadyInCart = cartState.cartItems.find(
      (cartItem) => cartItem._id === item._id
    );

    if (isAlreadyInCart) {
      alert(`Item "${item.title}" is already in your cart.`);
      return; 
    }

    // --- 3. ADD TO CART ---
    dispatch({ 
      type: "addToCart", 
      payload: { ...item, quantity: quantity } 
    });

    alert(`${quantity} ${item.title} added to cart successfully!`);
  };

  return (
    <div className="max-w-6xl mx-auto mt-12 p-6">
      <div className="flex flex-col md:flex-row gap-12 items-start">
        
        {/* Left: Product Image */}
        <div className="w-full md:w-1/2 bg-white p-4 rounded-3xl shadow-sm border border-gray-100">
          <img
            src={`http://localhost:9000/images/${item.productImage}`}
            alt={item.title}
            className="w-full h-auto object-contain rounded-2xl"
            onError={(e) => { e.target.src = "https://placehold.co/500?text=No+Image"; }}
          />
        </div>

        {/* Right: Product Details */}
        <div className="w-full md:w-1/2 space-y-6">
          <h1 className="text-4xl font-extrabold text-gray-900">{item.title}</h1>

          <div className="flex items-center gap-4">
            <span className="text-3xl font-bold text-amber-600">
              Rs. {(item.price * quantity).toLocaleString()} 
            </span>
          </div>

          <div className="border-t border-b py-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Description</h3>
            <p className="text-gray-600 leading-relaxed">
              {item.description || "Premium product with high quality build."}
            </p>
          </div>

          <div className="space-y-4">
            <label className="block text-sm font-medium text-gray-700">Select Quantity</label>
            <div className="flex items-center gap-6">
              <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden bg-white">
                <button 
                  className="px-5 py-2 hover:bg-gray-100 font-bold border-r transition-colors"
                  onClick={decrement}
                >
                  −
                </button>
                <span className="px-6 font-bold text-lg min-w-[50px] text-center">
                  {quantity}
                </span>
                <button 
                  className="px-5 py-2 hover:bg-gray-100 font-bold border-l transition-colors"
                  onClick={increment}
                >
                  +
                </button>
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              className="w-full md:w-auto px-12 py-4 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl shadow-lg transition-all active:scale-95"
            >
              Add To Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;