import express from "express"
import { emailQueue } from "./queue.js"
import { Backoffs, delay } from "bullmq"

const app = express()
app.use(express.json())

app.post("/welcome-email", (req, res) => {
  const job = emailQueue.add(
    "send-welcome-mail",
    {
      to: req.body.to,
      name: req.body.name || "Learner",
    },
    {
      attempts: 3,
      backoffs: {
        type: "exponential",
        delay: 1000,
      },
    },
  )
  response.json({
    message: "Welcome email job added to the queue!",
    jobId: job.id,
  })
})

app.listen(3000, () => {
  console.log("Server is running on the http://localhost:3000")
})
