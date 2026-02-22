import express from "express";
import authRoutes from "./routes/auth.route.js";
import { connectDB } from "./lib/db.js";
import cookieParser from "cookie-parser";

const app = express();
app.use(express.json());
app.use(cookieParser());

const port = process.env.PORT ;
app.use("/api/auth", authRoutes);
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
    connectDB();
});