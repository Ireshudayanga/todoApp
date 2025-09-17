import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import todosRouter from "./routes/todos.mjs";
import authRouter from "./routes/auth.mjs";

dotenv.config();

const app = express();

// middleware
app.use(cors());               // allow frontend origin in dev
app.use(express.json());       // parse JSON bodies

// routes
app.get("/", (_, res) => res.send("To-Do API is running 🚀"));
app.use("/api/todos", todosRouter);
app.use("/api/auth", authRouter);

// connect + start
const { PORT = 4000, MONGODB_URI } = process.env;

if (!MONGODB_URI) {
  console.error("❌ Missing MONGODB_URI in .env");
  process.exit(1);
}

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () => {
      console.log(`✅ Server listening at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  });
