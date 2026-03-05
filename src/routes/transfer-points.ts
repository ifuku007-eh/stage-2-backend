import express from "express";
import { transferPoints } from "../controllers/transfer-points";

const router = express.Router();

router.post("/transfer-points", transferPoints);

export default router;