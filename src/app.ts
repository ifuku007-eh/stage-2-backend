import express from "express";
import dotenv from "dotenv";
import transferRoutes from "./routes/transfer-points";

dotenv.config();

const app = express();

app.use(express.json());

app.use("/", transferRoutes);

app.use((err: any, req: any, res: any, next: any) => {
  res.status(400).json({
    message: err.message
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});