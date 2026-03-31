import express from "express"
import { loginSupplier } from "../controllers/supplier-auth"

const router = express.Router()

router.post("/login", loginSupplier)

export default router