const jwt = require("jsonwebtoken");

// Exige un token válido (Authorization: Bearer <token>) para seguir
module.exports = function requireAuth(req, res, next) {
  const [scheme, token] = (req.headers.authorization ?? "").split(" ");
  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ error: "No autorizado" });
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({ error: "No autorizado" });
  }
  next();
};
