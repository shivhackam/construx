const express = require("express");
const bcrypt = require("bcrypt");
const db = require("../config/db");
const router = express.Router();

// Register
router.post("/register", async (req, res) => {
  const { name, email, password, role } = req.body;
  const hash = await bcrypt.hash(password, 10);

  const sql = "INSERT INTO users (name,email,password,role) VALUES (?,?,?,?)";
  db.query(sql, [name, email, hash, role], (err) => {
    if (err) return res.status(500).send(err);
    res.send("User Registered");
  });
});

// Login
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email=?";
  db.query(sql, [email], async (err, result) => {
    if (err || result.length === 0) return res.send("Invalid Email");

    const user = result[0];
    const match = await bcrypt.compare(password, user.password);

    if (!match) return res.send("Wrong Password");

    res.json({
      message: "Login Success",
      userId: user.id,
      role: user.role
    });
  });
});

module.exports = router;
