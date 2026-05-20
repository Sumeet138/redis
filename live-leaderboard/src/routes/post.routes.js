import { Router } from "express"
import {
  incrementViewCount,
  getViewCount,
} from "../controllers/post.controller.js"

const router = Router()

router.post("/:id/view", incrementViewCount)
router.get("/:id/views", getViewCount)

export default router
