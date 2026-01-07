const express = require("express");
const auth = require("../middleware/authMiddleware");
const controller = require("../controllers/workerController");
const router = express.Router();

router.get("/jobs", auth("worker"), controller.viewJobs);
router.post("/apply", auth("worker"), controller.applyJob);
router.get("/applications/:id", auth("worker"), controller.myApplications);

module.exports = router;
