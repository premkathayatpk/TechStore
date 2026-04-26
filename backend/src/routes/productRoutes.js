import express from "express";
import upload from "../middleware/upload.js";
import {
  createProduct,
  deleteProduct,
  getProduct,
  updateProduct,
} from "../controllers/productController.js";

const productRoutes = express.Router();
productRoutes.post(
  "/createProduct",
  upload.single("productImage"),
  createProduct,
);
productRoutes.get("/getProduct", getProduct);
productRoutes.put(
  "/updateProduct/:id",
  upload.single("productImage"),
  updateProduct,
);
productRoutes.delete("/deleteProduct/:id", deleteProduct);

export default productRoutes;
