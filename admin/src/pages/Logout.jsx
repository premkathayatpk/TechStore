import React, { useContext } from "react";
import { AuthContext } from "../context/AuthProvider";

const Logout = () => {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };
  return <div>Logout</div>;
};

export default Logout;
