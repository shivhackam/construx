module.exports = (requiredRole) => {
  return (req, res, next) => {
    const role = req.headers.role; // frontend se role bhejna

    if (!role) return res.status(401).send("Role missing");

    if (role !== requiredRole) {
      return res.status(403).send("Access Denied");
    }

    next();
  };
};
