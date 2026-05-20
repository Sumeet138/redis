import redis from "../config/redis.js"

const LEADERBOARD_KEY = "leaderboard"

export const addScore = async (req, res) => {
  const { userId, points } = req.body

  if (!userId || points === undefined)
    return res.status(400).json({ error: "userId and points are required" })

  // ZINCRBY key increment member
  const newScore = await redis.zincrby(LEADERBOARD_KEY, points, userId)

  res.json({ userId, newScore: parseFloat(newScore) })
}

// GET /leaderboard
export const getTopLeaders = async (req, res) => {
  // ZREVRANGE key 0 9 WITHSCORES — top 10, highest score first
  const result = await redis.zrevrange(LEADERBOARD_KEY, 0, 9, "WITHSCORES")

  // result = ["user:1", "100", "user:2", "80", ...]
  // pair them up
  const leaders = []
  for (let i = 0; i < result.length; i += 2) {
    leaders.push({
      rank: i / 2 + 1,
      userId: result[i],
      score: parseFloat(result[i + 1]),
    })
  }

  res.json({ leaders })
}

// GET /leaderboard/:userid/rank
export const getUserRank = async (req, res) => {
  const { userid } = req.params

  // ZREVRANK returns 0-indexed, null if not found
  const rank = await redis.zrevrank(LEADERBOARD_KEY, userid)

  if (rank === null)
    return res.status(404).json({ error: "User not found in leaderboard" })

  const score = await redis.zscore(LEADERBOARD_KEY, userid)

  res.json({ userId: userid, rank: rank + 1, score: parseFloat(score) })
}
