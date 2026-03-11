import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
import sopRoutes from "./routes/sopRoutes.js";
import queryRoutes from "./routes/queryRoutes.js";
import suggestionRoutes from "./routes/suggestionRoutes.js";
dotenv.config();

const app = express();
const allowedOrigins = [
  "https://sop-agent.onrender.com",
  "http://localhost:3000",
];

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  }),
);
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/sop", sopRoutes);
app.use("/api/query", queryRoutes);
app.use("/api/suggestions", suggestionRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB error:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
