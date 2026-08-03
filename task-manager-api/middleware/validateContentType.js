const validateContentType = (req, res, next) => {
  if (req.method === 'POST' || req.method === 'PUT') {
    if (req.headers['content-type'] !== 'application/json') {
      return res.status(400).json({
        success: false,
        error: "Content-Type must be application/json"
      });
    }
  }
  next();
};

module.exports = validateContentType;
