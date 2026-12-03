function requestLogger(req, res, next) {
  const start = Date.now();

  res.on('finish', () => {
    const durationMs = Date.now() - start;
    console.log(${req.method}  ->  (ms));
  });

  next();
}
module.exports = requestLogger;
