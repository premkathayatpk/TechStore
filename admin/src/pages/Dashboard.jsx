import React from "react";

const Dashboard = () => {
  return (
    <div className="flex flex-col gap-5 py-4 px-4">
      <div className="flex flex-wrap justify-between ">
        <div className="bg-white px-3 py-2 rounded-md">
          <h2>Total Revenue</h2>
        </div>
        <div className="bg-white px-3 py-2 rounded-md">
          <h2>Total Order</h2>
        </div>
        <div className="bg-white px-3 py-2 rounded-md">
          <h2>Total Customer</h2>
        </div>
      </div>
      <div className="bg-white px-3 py-2 rounded-md">Sales Analytic</div>
      <div className="bg-white px-3 py-2 rounded-md">Top Selling Products</div>
    </div>
  );
};

export default Dashboard;
