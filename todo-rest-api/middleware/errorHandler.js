const errorHandler = (err, req, res, next) => {
  // Handle malformed JSON syntax in request body
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      error: 'Invalid JSON payload format',
    });
  }

  // Handle Mongoose validation errors
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((val) => val.message);
    return res.status(400).json({
      success: false,
      error: messages.join(', '),
    });
  }

  // Handle invalid MongoDB ObjectId formats
  if (err.name === 'CastError') {
    return res.status(404).json({
      success: false,
      error: 'Task not found (Invalid ID format)',
    });
  }

  // Log internal error on the server, return clean 500 to client
  console.error('[Internal Server Error]:', err);
  res.status(500).json({
    success: false,
    error: 'Internal Server Error',
  });
};

module.exports = errorHandler;
