const express = require("express");
const { Queue } = require("bullmq");
const Redis = require("ioredis");

require("dotenv").config();

const app = express();
app.use(express.json());

const redis = new Redis({
  host: process.env.REDIS_HOST,
  port: process.env.REDIS_PORT,
});

const eventQueue = new Queue("eventQueue", { connection: redis });

app.post("/event", async (req, res) => {
  const { site_id, event_type, path, user_id, timestamp } = req.body;

  if (!site_id || !event_type) {
    return res.status(400).json({ error: "site_id and event_type required" });
  }

  await eventQueue.add("newEvent", {
    site_id,
    event_type,
    path,
    user_id,
    timestamp,
  });

  return res.status(200).json({ status: "success" });
});

app.listen(3000, () => console.log("Ingestion API running on port 3000"));
