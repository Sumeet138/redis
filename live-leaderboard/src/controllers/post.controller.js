import redis from "../config/redis.js"

export const incrementViewCount = async (req, res) => {
  const { id } = req.params
  const { userId } = req.body

  if (!userId) return res.status(400).json({ error: "userId is required" })

  const key = `post:${id}:views`
  const views = await redis.incr(key)
  res.json({ postId: id, views })
}

export const getViewCount = async (req, res) => {
  const { id } = req.params
  const key = `post:${id}:views`

  const views = await redis.get(key)
  res.json({ postId: id, views: views ? parseInt(views) : 0 })
}
