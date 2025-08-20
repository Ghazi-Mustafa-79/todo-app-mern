exports.pageNotFound = (req, res, next) => {
  res.status(404).json({
    message: "Page not found",
    error: "The requested resource could not be found."
  });
};
