import { Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./context/AuthProvider";

import Dashboard from "./pages/Dashboard";
import Product from "./pages/Product";
import Order from "./pages/Order";
import Login from "./pages/Login";
import AdminLayout from "./components/AdminLayout";
import Logout from "./pages/Logout";
import Sales from "./pages/Sales";
import Customer from "./pages/Customer";
import AddProduct from "./pages/AddProduct";
import Setting from "./pages/Setting";

/* =========================
   Protected Route
========================= */
const ProtectedRoute = ({ children }) => {
  const { user, isLoading } = useContext(AuthContext);

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return user ? children : <Navigate to="/login" replace />;
};

/* =========================
   Login Redirect (if already logged in)
========================= */
const LoginRedirect = () => {
  const { user, isLoading } = useContext(AuthContext);

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return user ? <Navigate to="/admin" replace /> : <Login />;
};

/* =========================
   Root Redirect (FIX FOR RELOAD ISSUE)
========================= */
const RootRedirect = () => {
  const { user, isLoading } = useContext(AuthContext);

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return user ? (
    <Navigate to="/admin" replace />
  ) : (
    <Navigate to="/login" replace />
  );
};

/* =========================
   APP ROUTES
========================= */
const App = () => {
  return (
    <Routes>
      {/* Root route (FIXED) */}
      <Route path="/" element={<RootRedirect />} />

      {/* Login */}
      <Route path="/login" element={<LoginRedirect />} />

      {/* Protected Admin Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="product" element={<Product />} />
        <Route path="add-product" element={<AddProduct />} />
        <Route path="customer" element={<Customer />} />
        <Route path="order" element={<Order />} />
        <Route path="sales" element={<Sales />} />
        <Route path="setting" element={<Setting />} />
        <Route path="logout" element={<Logout />} />
      </Route>

      {/* Optional fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;
