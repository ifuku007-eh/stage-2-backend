import express from "express"
import { upload } from "../middleware/upload-middleware"
import { uploadProfilePicture } from "../controllers/upload-controller"

const router = express.Router()

router.post("/profile-picture/:id", upload.single("image"), uploadProfilePicture)

export default router