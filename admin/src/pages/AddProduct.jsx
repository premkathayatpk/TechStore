import { Plus, Upload } from "lucide-react";
import React, { useState } from "react";

const AddProduct = () => {
  const [image, setImage] = useState(null); //for preview
  const [imageFile, setImageFile] = useState(null); //for backend
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
      setImageFile(file);
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    // validation
    if (
      !title ||
      !price ||
      !quantity ||
      !category ||
      !description ||
      !imageFile
    ) {
      alert("Please fill all fields");
      return;
    }

    try {
      const formData = new FormData();

      formData.append("productImage", imageFile);
      formData.append("title", title);
      formData.append("price", price);
      formData.append("quantity", quantity);
      formData.append("category", category);
      formData.append("description", description);
      console.log(formData);
      const res = await fetch(
        "http://localhost:9000/api/product/createProduct",
        {
          method: "POST",
          body: formData,
        },
      );
      const data = await res.json();

      if (res.ok) {
        alert("Product added Successfully");

        setImage(null);
        setImageFile(null);
        setTitle("");
        setPrice("");
        setQuantity("");
        setCategory("");
        setDescription("");
      } else {
        alert(data.message || "Error adding product");
      }
    } catch (error) {
      console.error(error);
      alert("Server error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center  p-4">
      <form
        className="w-full max-w-xl bg-white rounded-2xl shadow-xl p-6 space-y-5"
        onSubmit={handleSubmit}
      >
        <h2 className="flex justify-center items-center gap-2 text-2xl font-bold text-center text-gray-800">
          <Plus size={25} />
          Add Product
        </h2>
        <div className="flex flex-col items-center">
          <label className="text-sm font-medium text-gray-600 mb-2">
            Product Image
          </label>

          <label className="w-40 h-40 flex items-center justify-center border-2 border-dashed border-purple-400 rounded-xl cursor-pointer overflow-hidden bg-purple-50 hover:bg-purple-200 transition">
            {image ? (
              <img
                src={image}
                alt="Product"
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="flex flex-col justify-center items-center text-gray-500 text-sm text-center px-2">
                <Upload />
                Click to upload image
              </span>
            )}

            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </label>
        </div>
        <div>
          <label className="text-sm font-medium text-gray-600">Title</label>
          <input
            type="text"
            placeholder="Enter product title"
            className="w-full mt-1 border rounded-lg p-2 focus:ring-2 focus:ring-purple-400"
            value={title}
            onChange={(e) => {
              // console.log(e);
              setTitle(e.target.value);
            }}
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-gray-600">Price</label>
            <input
              type="number"
              placeholder="Price"
              className="w-full mt-1 border rounded-lg p-2 focus:ring-2 focus:ring-purple-400"
              value={price}
              onChange={(e) => {
                // console.log(e);
                setPrice(e.target.value);
              }}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600">
              Quantity
            </label>
            <input
              type="number"
              placeholder="Qty"
              className="w-full mt-1 border rounded-lg p-2 focus:ring-2 focus:ring-purple-400"
              value={quantity}
              onChange={(e) => {
                // console.log(e);
                setQuantity(e.target.value);
              }}
            />
          </div>
        </div>
        <div>
          <label className="text-sm font-medium text-gray-600">Category</label>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full mt-1 border rounded-lg p-2 focus:ring-2 focus:ring-purple-400 bg-white"
          >
            <option value="">Select Category</option>
            <option value="Smartphone">Smartphone</option>
            <option value="Laptop">Laptop</option>
            <option value="Gaming">Gaming</option>
            <option value="Accessories">Accessories</option>
          </select>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-600">
            Description
          </label>
          <textarea
            rows="4"
            placeholder="Enter product description"
            className="w-full mt-1 border rounded-lg p-2 focus:ring-2 focus:ring-purple-400"
            value={description}
            onChange={(e) => {
              // console.log(e);
              setDescription(e.target.value);
            }}
          />
        </div>
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white py-2 rounded-lg font-medium hover:opacity-80 transition cursor-pointer"
        >
          Add Product
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
