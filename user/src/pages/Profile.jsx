import { useContext } from "react";
import { AuthContext } from "../context/AuthProvider";
import { useNavigate } from "react-router-dom";

function Profile() {
  const { user, setUser, isLoading, isError } = useContext(AuthContext);
  const navigate = useNavigate();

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

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="max-w-4xl mx-auto">
        {!isError && user ? (
          <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 overflow-hidden flex flex-col md:flex-row">
            
            {/* Left Side: Avatar & Role Badge */}
            <div className="md:w-1/3 bg-gray-900 p-8 flex flex-col items-center justify-center text-white text-center">
              <div className="relative">
                <img
                  className="w-48 h-48 rounded-full object-cover border-4 border-amber-500 p-1 bg-white"
                  src={`http://localhost:9000/images/${user?.image}`}
                  alt="user profile"
                  
                />
                <span className="absolute bottom-2 right-2 bg-green-500 h-5 w-5 rounded-full border-4 border-gray-900"></span>
              </div>
              <h2 className="mt-4 text-xl font-bold">{user.name}</h2>
              <span className="mt-2 px-4 py-1 bg-amber-500/20 text-amber-400 text-xs font-black uppercase tracking-widest rounded-full border border-amber-500/30">
                {user.role}
              </span>
            </div>

            {/* Right Side: Details & Actions */}
            <div className="md:w-2/3 p-10 space-y-8">
              <div>
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-6">Account Information</h3>
                
                <div className="grid grid-cols-1 gap-y-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-gray-100 rounded-xl text-gray-500">📧</div>
                    <div>
                      <p className="text-xs text-gray-400 font-medium">Email Address</p>
                      <p className="text-lg font-semibold text-gray-800">{user.email}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-gray-100 rounded-xl text-gray-500">🆔</div>
                    <div>
                      <p className="text-xs text-gray-400 font-medium">User ID</p>
                      <p className="text-sm font-mono text-gray-500">{user._id}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-gray-100 flex flex-wrap gap-4">
                <button 
                  className="px-8 py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-black transition-all active:scale-95"
                  onClick={() => navigate('/orderHistory')}
                >
                  View My Orders
                </button>
                <button
                  onClick={logout}
                  className="px-8 py-3 border-2 border-red-100 text-red-600 rounded-xl font-bold hover:bg-red-50 transition-all active:scale-95"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
             <h2 className="text-2xl font-bold text-gray-400 italic">User session not found. Please log in again.</h2>
             <button 
               onClick={() => navigate('/login')}
               className="mt-6 px-10 py-3 bg-amber-600 text-white rounded-xl font-bold"
             >
               Go to Login
             </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Profile;