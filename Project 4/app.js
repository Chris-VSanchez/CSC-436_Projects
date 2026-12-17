import express from "express";
import cors from "cors";

// From /Config
import { config } from "./Config/env.js";

// From /Middleware
import { notFound, errorHandler } from "./Middleware/errors.js";
import { logger } from "./Middleware/logger.js";

// From /Routes
import gamesRouter from "./Routes/games.js";

const app = express();

// Log every request
app.use(logger);

// CORS Origins list
app.use(cors({ origin: config.corsOrigins }));

// Turn JSON bodies to req.body
app.use(express.json());

// Routes
app.get("/", (req, res) =>
{
  res.json({ name: "Game Library API", tryThese: ["/api/health", "/api/games"]});
});

// Health check at /api/health
app.get("/api/health", (req, res) =>
{
  res.json({
    status: "O.K.", 
    runningOn: req.app.locals.startedBy === "server.js" ? "Local Machine" :  "Vercel",
    database: config.useSupabase ? "Supabase" : "Sample Data (No Supabase keys found)",
    corsOrigins: config.corsOrigins,
    time: new Date().toISOString()
  });
});

// API endpoint
app.use("/api/games", gamesRouter);

// No match
app.use(notFound);

// Error thrown
app.use(errorHandler);

export default app;