import { Router } from "express"
import { updateStockFromSuppliers } from "../controllers/supplier-controller"

const router = Router()

router.post("/stock", updateStockFromSuppliers)

export default router