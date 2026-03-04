import { Router } from "express"
import {
  getPosts,
  getPostComments,
  getCommentsSummary,
  createPost,
  createComment
} from "../controllers/post-controller"

const router = Router()

router.get("/", getPosts)
router.post("/", createPost)
router.post("/comments", createComment)
router.get("/comments-summary", getCommentsSummary)
router.get("/:id/comments", getPostComments)

export default router