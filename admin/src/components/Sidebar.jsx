import { NavLink, useNavigate } from "react-router-dom";
import logo from "../assets/react.svg";
import {
  ClipboardList,
  Home,
  LogOut,
  Package,
  Settings,
  TrendingUp,
  Users,
} from "lucide-react";
import { useContext } from "react";
import { AuthContext } from "../context/AuthProvider";
const Sidebar = () => {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };
  return (
    <div className="border-r-2 border-gray-300">
      <div className="shadow flex flex-col items-center py-3 ">
        <img src={logo} className="h-12" alt="logo" />
        <h3 className="text-orange-400 font-bold ">TECHSTORE</h3>
      </div>

      <div className="flex flex-col px-5 py-8 gap-4  h-[100vh] w-50">
        <NavLink
          className="hover:bg-[#74e5ca] hover:font-bold flex items-center gap-2 px-4 py-2 rounded-md"
          to="/"
        >
          <Home size={20} />
          Dashboard
        </NavLink>
        <NavLink
          className="hover:bg-[#74e5ca] hover:font-bold flex items-center gap-2 px-4 py-2 rounded-md"
          to="product"
        >
          <Package />
          Products
        </NavLink>
        <NavLink
          className="hover:bg-[#74e5ca] hover:font-bold flex items-center gap-2 px-4 py-2 rounded-md"
          to="order"
        >
          <ClipboardList />
          Orders
        </NavLink>
        <NavLink
          className="hover:bg-[#74e5ca] hover:font-bold flex items-center gap-2 px-4 py-2 rounded-md"
          to="sales"
        >
          <TrendingUp />
          Sales
        </NavLink>
        <NavLink
          className="hover:bg-[#74e5ca] hover:font-bold flex items-center gap-2 px-4 py-2 rounded-md"
          to="customer"
        >
          <Users />
          Customer
        </NavLink>
        <NavLink
          className="hover:bg-[#74e5ca] hover:font-bold flex items-center gap-2 px-4 py-2 rounded-md"
          to="setting"
        >
          <Settings />
          Setting
        </NavLink>

        <button
          className="border hover:bg-[#74e5ca] hover:font-bold flex items-center gap-2 px-4 py-2 rounded-md"
          onClick={handleLogout}
        >
          <LogOut />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
