const express = require("express");
const auth = require("../middleware/authMiddleware");
const controller = require("../controllers/adminController");
const router = express.Router();

router.get("/users", auth("admin"), controller.getAllUsers);
router.get("/jobs", auth("admin"), controller.getAllJobs);
router.delete("/user/:id", auth("admin"), controller.deleteUser);

module.exports = router;


router.get("/materials", auth("admin"), (req, res) => {
  db.query("SELECT * FROM materials", (err, result) => {
    if (err) return res.send("Error");
    res.json(result);
  });
});



router.get("/stats", auth("admin"), (req, res) => {
  const stats = {};

  db.query("SELECT COUNT(*) AS users FROM users", (e,r1)=>{
    stats.users = r1[0].users;

    db.query("SELECT COUNT(*) AS jobs FROM jobs", (e,r2)=>{
      stats.jobs = r2[0].jobs;

      db.query("SELECT COUNT(*) AS materials FROM materials", (e,r3)=>{
        stats.materials = r3[0].materials;
        res.json(stats);
      });
    });
  });
});
