import express from "express";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import { connectDB } from "./db.js";
const app = express();
connectDB();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello world ");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
