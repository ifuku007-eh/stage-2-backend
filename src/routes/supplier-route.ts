import express from "express"
import {
  registerSupplier,
  loginSupplier,
  getSupplierProducts
} from "../controllers/supplier-controller"

import { authenticate } from "../middleware/authentication"

const router = express.Router()

router.post("/register", registerSupplier)
router.post("/login", loginSupplier)

router.get("/products", authenticate, getSupplierProducts)

export default router