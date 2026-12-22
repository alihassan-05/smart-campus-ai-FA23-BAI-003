// Central error handler. Express recognises it by its four parameters.
function errorHandler(err, req, res, _next) {
   if (err.name === 'CastError'){
    return res.status(400).json({ message: 'Invalid id' });
  }
  const status = err.status || err.statusCode || 500;

  if (status >= 500) {
    console.error(err);
  }

  res.status(status).json({
    message: err.message
  });
}

module.exports = errorHandler;
