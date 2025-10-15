import dotenv from "dotenv";
import express from "express";
import imageRoutes from "./routes/imageRoutes.js";
import mongoose from "mongoose";

dotenv.config();

const app = express();
app.use(express.json());

if (process.env.MONGO_URI) {
  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log("Mongo connected"))
    .catch((err) => console.error(err));
}
app.use("/api/images", imageRoutes);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));