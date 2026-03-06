import { Router } from "express"
import { transferPoints } from "../controllers/transfer-points"
import { authenticate } from "../middleware/auth-middleware"

const router = Router()

router.post("/transfer-points", authenticate, transferPoints)

export default router