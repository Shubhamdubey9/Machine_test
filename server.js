import dotenv from "dotenv";
import express from "express";
import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";

dotenv.config();

const PORT = Number(process.env.PORT) || 5000;
const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status_code: "200", message: "Machine test API is running" });
});

app.use("/api/users", userRoutes);

app.use((req, res) => {
  res.status(404).json({ status_code: "404", message: "Route not found" });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res
    .status(500)
    .json({ status_code: "500", message: err.message || "Server error" });
});

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
