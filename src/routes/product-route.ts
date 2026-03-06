import express from "express"
import { authenticate } from "../middleware/authentication"
import { adminOnly } from "../middleware/adminOnly"
import { deleteProduct } from "../controllers/product-controller"

const router = express.Router()

router.delete(
  "/products/:id",
  authenticate,
  adminOnly,
  deleteProduct
)

export default router