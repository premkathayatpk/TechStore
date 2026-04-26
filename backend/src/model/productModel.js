import mongoose from "mongoose";

const productSchema = mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    unique: true,
  },
  price: {
    type: Number,
    required: true,
    trim: true,
  },
  productImage: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
    trim: true,
  },
  quantity: {
    type: Number,
    default: 1,
  },
  category: {
    type: String,
    enum: ["Smartphone", "Laptops", "Accessories", "Gaming"],
    required: true,
  },
});

const Product = mongoose.model("Product", productSchema);

export default Product;
