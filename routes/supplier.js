const express = require("express");
const auth = require("../middleware/authMiddleware");
const controller = require("../controllers/supplierController");
const router = express.Router();

router.post("/material", auth("supplier"), controller.addMaterial);
router.get("/requests/:id", auth("supplier"), controller.viewRequests);
router.put("/request/:id", auth("supplier"), controller.updateRequest);

module.exports = router;
