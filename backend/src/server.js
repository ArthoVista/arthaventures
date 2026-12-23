require("./config/env");

const app = require("./app");
const { PORT, NODE_ENV } = require("./config/env");

const server = app.listen(PORT, () => {
  console.log("ARTHA VENTURES API");
  console.log(`Server running on port ${PORT}`);
  console.log(`Environment: ${NODE_ENV}`);
  console.log(`Health: http://localhost:${PORT}/api/health`);
});

function shutdown(signal) {
  console.log(`${signal} received. Shutting down...`);

  server.close((error) => {
    if (error) {
      console.error(error);
      process.exit(1);
    }

    process.exit(0);
  });
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));