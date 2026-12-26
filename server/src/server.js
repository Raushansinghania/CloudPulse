import serviceRoutes from "./routes/serviceRoutes.js";
import connectDB from "./config/db.js";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());
app.use("/api/services", serviceRoutes);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to CloudPulse API"
  });
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    application: "CloudPulse",
    status: "Running",
    timestamp: new Date().toISOString()
  });
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API endpoint not found"
  });
});

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`CloudPulse API running on port ${PORT}`);
  });
};

startServer();