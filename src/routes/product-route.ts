import express from "express";
import { createProduct } from "../controllers/product-controller";
import { upload } from "../middleware/upload-middleware";

const router = express.Router();

// upload image + create product
router.post("/", upload.single("image"), createProduct);

export default router;
