// 404: Not Found
export function notFound(req, res)
{
  res.status(404).json({ error: `No route for ${req.method} ${req.originalUrl}` });
}

// Error handling
export function errorHandler(err, req, res, next)
{
  // 400: Bad Request
  if( err.type === "entity.parse.failed")
    return res.status(400).json({ error: "Request body is not valid JSON." }); 

  console.error("Error: ", err.message);
  res.status(err.status ?? 500).json({ error: "Something went wrong." })
}