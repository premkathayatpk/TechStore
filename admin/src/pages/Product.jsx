import { PackagePlus, Plus } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

const Product = () => {
  const navigate = useNavigate();
  return (
    <div className="py-5 px-5">
      <div className="flex justify-between ">
        <h2 className="flex gap-1 items-center">
          <PackagePlus size={20} />
          <span className="text-md font-bold">Add product New</span>
        </h2>
        <button
          className="flex bg-green-400 rounded-md px-2 py-1 cursor-pointer"
          onClick={() => {
            navigate("/admin/add-product");
          }}
        >
          <Plus />
          Add Product
        </button>
      </div>

      <div className="py-5">
        <h1 className="text-xl font-bold">Product List</h1>
        <table className="border">
          <tr className="border">
            <th>Image</th>
            <th>Name</th>
            <th>Price</th>
            <th>Inventory</th>
            <th>Category</th>
            <th>Description</th>
            <th>Action</th>
          </tr>
          <tr></tr>
        </table>
      </div>
    </div>
  );
};

export default Product;
