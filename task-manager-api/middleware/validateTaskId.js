const validateTaskId = (req, res, next) => {
  const { id } = req.params;
  // Simple check for valid ID format, e.g., if it's supposed to be an integer
  if (!id || isNaN(parseInt(id, 10))) {
    return res.status(400).json({
      success: false,
      error: "Invalid task ID"
    });
  }
  next();
};

module.exports = validateTaskId;
