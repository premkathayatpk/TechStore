import express from "express";
import cors from "cors";
const app = express();
import dotenv from "dotenv";
import connectDb from "./src/db/configDb.js";
import userRouter from "./src/routes/userRoutes.js";
import cookieParser from "cookie-parser";
import productRouter from "./src/routes/productRoutes.js";
import orderRouter from "./src/routes/orderRoutes.js";
dotenv.config();

//DB
connectDb();

//Application setting
app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
  }),
);
app.use(cookieParser());

//Base Routes
app.use("/api/user", userRouter);
app.use("/images", express.static("public/images"));
app.use("/api/product", productRouter);
app.use("/api/order", orderRouter);
const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`Surver is running at port number ${PORT}`);
});
