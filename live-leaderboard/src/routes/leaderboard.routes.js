import { Router } from "express"
import {
  addScore,
  getTopLeaders,
  getUserRank,
} from "../controllers/leaderboard.controller.js"

const router = Router()

router.post("/score", addScore)
router.get("/", getTopLeaders)
router.get("/:userid/rank", getUserRank)

export default router
