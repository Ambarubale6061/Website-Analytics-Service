const express = require("express");
const { PrismaClient } = require("@prisma/client");

require("dotenv").config();

const app = express();
const prisma = new PrismaClient();

app.get("/stats", async (req, res) => {
  const { site_id, date } = req.query;
  if (!site_id) return res.status(400).json({ error: "site_id required" });

  let start, end;
  if (date) {
    start = new Date(date);
    end = new Date(date);
    end.setDate(end.getDate() + 1);
  }

  const events = await prisma.event.findMany({
    where: {
      site_id,
      timestamp: date ? { gte: start, lt: end } : undefined,
    },
  });

  const total_views = events.length;
  const unique_users = new Set(events.map((e) => e.user_id)).size;

  const pathCounts = events.reduce((acc, e) => {
    if (!acc[e.path]) acc[e.path] = 0;
    acc[e.path]++;
    return acc;
  }, {});

  const top_paths = Object.entries(pathCounts)
    .map(([path, views]) => ({ path, views }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 10);

  res.json({
    site_id,
    date: date || null,
    total_views,
    unique_users,
    top_paths,
  });
});

app.listen(3001, () => console.log("Reporting API running on port 3001"));
