const dotenv = require("dotenv");

dotenv.config();

const requiredVariables = [
  "GOOGLE_SHEETS_WEB_APP_URL",
];

for (const variable of requiredVariables) {
  if (!process.env[variable]) {
    throw new Error(`Missing environment variable: ${variable}`);
  }
}

module.exports = {
  PORT: process.env.PORT || 5000,
  NODE_ENV: process.env.NODE_ENV || "development",
  FRONTEND_URL: process.env.FRONTEND_URL || "http://localhost:5173",
  GOOGLE_SHEETS_WEB_APP_URL:
    process.env.GOOGLE_SHEETS_WEB_APP_URL,
};