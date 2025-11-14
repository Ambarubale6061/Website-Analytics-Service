const { Worker } = require("bullmq");
const Redis = require("ioredis");
const { PrismaClient } = require("@prisma/client");

require("dotenv").config();

const redis = new Redis({
  host: process.env.REDIS_HOST,
  port: process.env.REDIS_PORT,
});

const prisma = new PrismaClient();

const worker = new Worker(
  "eventQueue",
  async (job) => {
    const { site_id, event_type, path, user_id, timestamp } = job.data;
    await prisma.event.create({
      data: { site_id, event_type, path, user_id, timestamp },
    });
  },
  { connection: redis }
);

worker.on("completed", (job) => console.log(`Processed event ${job.id}`));
worker.on("failed", (job, err) =>
  console.error(`Failed event ${job.id}: ${err}`)
);
