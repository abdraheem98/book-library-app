export function errorHandler(error, req, res, next) {
  console.error(error);
  if (error.name === "ValidationError") return res.status(400).json({ message: error.message });
  if (error.name === "CastError") return res.status(400).json({ message: "Invalid value supplied." });
  res.status(500).json({ message: "Internal server error." });
}
