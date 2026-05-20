import express from "express"
import postRoutes from "./routes/post.routes.js"
import "./config/redis.js"
import leaderboardRoutes from "./routes/leaderboard.routes.js"

const app = express()
app.use(express.json())

app.use("/post", postRoutes)
app.use("/leaderboard", leaderboardRoutes)

app.get("/health", (req, res) => res.json({ status: "ok" }))

app.listen(3000, () => {
  console.log("Server is running on the http://localhost:3000")
})
