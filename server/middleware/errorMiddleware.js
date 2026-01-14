const errorMiddleware = (err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || "REFER THE NECESSARY DOCS";
  const extraDetails = err.extraDetails || "error details not provided";
  return res.status(status).json({
    message,
    extraDetails,
  });
};

module.exports = errorMiddleware;
