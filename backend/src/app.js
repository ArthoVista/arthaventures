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

app.use(cors({
  origin: [
    FRONTEND_URL,
    "http://localhost:5173",
    "https://www.arthaventures.co.in"
  ],
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type"],
}));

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