const db = require("../config/db");

exports.getAllUsers = (req, res) => {
  db.query("SELECT id,name,email,role FROM users", (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
};

exports.getAllJobs = (req, res) => {
  db.query("SELECT * FROM jobs", (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
};

exports.deleteUser = (req, res) => {
  db.query("DELETE FROM users WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).send(err);
    res.send("User Deleted");
  });
};
