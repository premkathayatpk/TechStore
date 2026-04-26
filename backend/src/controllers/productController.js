import Product from "../model/productModel.js";
import fs from "fs";
import path from "path";

export const createProduct = async (req, res) => {
  try {
    // 1. Check if file exists (Multer check)
    if (!req.file) {
      return res
        .status(400)
        .json({ success: false, message: "Image is required!" });
    }

    const { title, description, price, quantity, category } = req.body;
    const fileName = req.file.filename;

    // 2. Validate Text Fields
    if (!title || !description || !price || !category) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required!" });
    }

    // 3. Create Product (Mapping fileName to 'image' as per your Schema)
    const newProduct = new Product({
      title,
      description,
      price,
      quantity: quantity || 1,
      productImage: fileName,
      category,
    });

    await newProduct.save();

    res.status(201).json({
      success: true,
      message: "Product successfully added!",
      product: newProduct,
    });
  } catch (error) {
    // Handle Duplicate Title (Error 11000)
    if (error.code === 11000) {
      return res
        .status(400)
        .json({ success: false, message: "Product title must be unique!" });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getProduct = async (req, res) => {
  try {
    const products = await Product.find();
    if (products.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "No products found!" });
    }
    res.status(200).json({ success: true, products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, price, quantity, category } = req.body;

    const product = await Product.findById(id);
    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found!" });
    }

    // If a new image is uploaded, use it. Otherwise, use the old one.
    const imagePath = req.file ? req.file.filename : product.image;

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      { title, description, price, quantity, category, image: imagePath },
      { new: true, runValidators: true },
    );

    res.status(200).json({
      success: true,
      message: "Product updated successfully!",
      product: updatedProduct,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found!" });
    }

    // Optional: Delete the physical file from the folder
    const filePath = path.join("public/images", product.image);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    res
      .status(200)
      .json({ success: true, message: "Product and image deleted!" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
