import express from "express"
import Redis from "ioredis"

const app = express()
app.use(express.json())

const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379")

const QUEUE_KEY = "queue:email"

app.post("/emails", async (req, res) => {
  const job = {
    to: req.body.to,
    subject: req.body.subject || "No subject",
    body: req.body.body || "No Body",
    createdAt: new Date().toISOString(),
  }
  await redis.lpush(QUEUE_KEY, JSON.stringify(job))
  res.json({ queued: true, job })
})

app.get("/emails/process", async (req, res) => {
  const rawJob = await redis.rpop(QUEUE_KEY)
  if (!rawJob) {
    return res.json({ message: "No job in queue" })
  }
  const job = JSON.parse(rawJob)
  //simulating job
  res.json({ message: "Email sent", job })
})

app.listen(3000, () => {
  console.log("Server is running on the http://localhost:3000")
})
