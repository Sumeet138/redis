import { Worker } from "bullmq"
import { connection } from "./queue.js"

const worker = new Worker(
  "emails",
  async (job) => {
    console.log("Processing email Job...", job.id, job.name, job.data)
    await Promise((resolve) => setTimeout(resolve, 1500))
    console.log("Email Job Completed", job.id, job.name, job.data)
  },
  { connection },
)

worker.on("completed", (job) => {
  console.log("Job Completed", job.id, job.name, job.data)
})
worker.on("failed", (job, err) => {
  console.log("Job failed", job.id, job.name, job.err)
})
