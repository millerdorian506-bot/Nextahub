import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/auth";
import walletRoutes from "./routes/wallet";
import productsRoutes from "./routes/products";
import ordersRoutes from "./routes/orders";
import adminRoutes from "./routes/admin";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/wallet", walletRoutes);
app.use("/products", productsRoutes);
app.use("/orders", ordersRoutes);
app.use("/admin", adminRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`NexaHub backend running on port ${PORT}`));
