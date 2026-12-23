const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const { FRONTEND_URL } = require("./config/env");
const queryRoutes = require("./routes/query.routes");
const {
  notFound,
  errorHandler,
} = require("./middleware/error.middleware");

const app = express();

app.disable("x-powered-by");

app.use(helmet());

const allowedOrigins = new Set([
  FRONTEND_URL,
  "http://localhost:5173",
  "http://localhost:4173",
  "https://arthaventures.co.in",
  "https://www.arthaventures.co.in",
]);

const corsOptions = {
  origin: (origin, callback) => {
    // Allow requests with no origin (server-to-server, curl, mobile apps)
    if (!origin) return callback(null, true);
    if (allowedOrigins.has(origin)) return callback(null, true);
    callback(new Error(`CORS: origin not allowed — ${origin}`));
  },
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type"],
  credentials: false,
};

// Handle preflight for all routes, then apply CORS to all responses
// app.options("*", cors(corsOptions));
app.use(cors(corsOptions));

app.use(express.json({ limit: "10kb" }));

const queryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many queries. Please try again later.",
  },
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Artha Ventures API is running.",
  });
});

app.use("/api/queries", queryLimiter, queryRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;