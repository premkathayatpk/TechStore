import { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthProvider";
import { CartContext } from "../context/CartProvider"; // Added for cart counter

function Header() {
  const { user, setUser, isLoading, isError } = useContext(AuthContext);
  const { state: cartState } = useContext(CartContext);
  const navigate = useNavigate();

  // Calculate total items in cart for the badge
  const cartCount = cartState?.cartItems?.reduce((acc, item) => acc + item.quantity, 0) || 0;

  const logout = async () => {
    try {
      let res = await fetch("http://localhost:9000/api/user/logout", {
        method: "GET",
        credentials: "include",
      });

      if (res.ok) {
        const data = await res.json();
        setUser(null);
        alert(data.message);
        navigate("/login");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* --- Logo Area --- */}
        <div className="flex items-center gap-8">
          <NavLink to="/" className="text-2xl font-black tracking-tighter text-amber-600 uppercase">
            Tech<span className="text-gray-900"> Store</span>
          </NavLink>

          {/* Navigation Links */}
          <nav className="hidden md:flex space-x-8 text-sm font-bold text-gray-600 uppercase tracking-wide">
            <NavLink to="/" className={({ isActive }) => isActive ? "text-amber-600" : "hover:text-amber-600 transition"}>Home</NavLink>
            <NavLink to="/about" className={({ isActive }) => isActive ? "text-amber-600" : "hover:text-amber-600 transition"}>About</NavLink>
            <NavLink to="/menu" className={({ isActive }) => isActive ? "text-amber-600" : "hover:text-amber-600 transition"}>Shop</NavLink>
          </nav>
        </div>

        {/* --- Action Icons Area --- */}
        <div className="flex items-center gap-6">
          {
          user&&(
<NavLink to="/cart" className="relative p-2 text-gray-700 hover:bg-gray-100 rounded-full transition">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-amber-600 text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-white">
                {cartCount}
              </span>
            )}
          </NavLink>
          )}
          

          {/* User Profile Dropdown */}
          <div className="relative group">
            <button className="flex items-center gap-2 p-1 border border-gray-200 rounded-full hover:shadow-md transition">
              <img
                className="w-8 h-8 rounded-full object-cover"
                src={!isLoading && !isError && user?.image 
                  ? `http://localhost:9000/images/${user.image}` 
                  : "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
                alt="Profile"
              />
              {user && <span className="hidden lg:block text-xs font-bold pr-2 text-gray-700">{user.name}</span>}
            </button>

            {/* Dropdown Menu */}
            <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-100 rounded-2xl shadow-xl py-2 invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-95 group-hover:scale-100 origin-top-right">
              {!isLoading && !isError && user ? (
                <>
                  <div className="px-4 py-2 border-b border-gray-50 mb-1">
                    <p className="text-xs text-gray-400">Signed in as</p>
                    <p className="text-sm font-bold truncate text-gray-800">{user.email}</p>
                  </div>
                  <NavLink to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-amber-600">Profile</NavLink>
                  <NavLink to="/orderHistory" className="block px-4 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-amber-600">My Orders</NavLink>
                  <hr className="my-1 border-gray-50" />
                  <button
                    onClick={logout}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 font-semibold"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <NavLink to="/login" className="block px-4 py-2 text-sm text-gray-700 hover:bg-amber-50">Login</NavLink>
                  <NavLink to="/register" className="block px-4 py-2 text-sm text-gray-700 hover:bg-amber-50">Create Account</NavLink>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;