import React from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { Outlet } from "react-router-dom";

const AdminLayout = () => {
  return (
    <div className="flex bg-[#ecf0ef] ">
      <Sidebar />

      <div className="flex flex-col w-full">
        <Header />

        <div>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
