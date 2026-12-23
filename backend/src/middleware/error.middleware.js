function notFound(req, res) {
  res.status(404).json({
    success: false,
    message: "API endpoint not found.",
  });
}

function errorHandler(error, req, res, next) {
  console.error("API Error:", error.message);

  if (res.headersSent) {
    return next(error);
  }

  res.status(502).json({
    success: false,
    message: "Unable to process your query right now. Please try again.",
  });
}

module.exports = {
  notFound,
  errorHandler,
};