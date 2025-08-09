import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import itemsRoutes from "./routes/itemsRoutes.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/items", itemsRoutes);

// Start server
app.listen(process.env.PORT, () => {
  console.log(`🚀 Server running on port ${process.env.PORT}`);
});
