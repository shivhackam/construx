const express = require("express");
const db = require("../config/db");
const auth = require("../middleware/authMiddleware");
const controller = require("../controllers/contractorController");
const router = express.Router();
router.post("/post-job", auth("contractor"), (req, res) => {
  const {
    contractor_id,
    description,
    location,
    workers_required,
    worker_type,
    salary
  } = req.body;

  const sql = `INSERT INTO jobs 
  (contractor_id, description, location, workers_required, worker_type, salary)
  VALUES (?,?,?,?,?,?)`;

  db.query(sql, [
    contractor_id,
    description,
    location,
    workers_required,
    worker_type,
    salary
  ], (err) => {
    if (err) return res.send("Error");
    res.send("Job Posted");
  });
});

router.get("/applications/:id", auth("contractor"), controller.viewApplications);

module.exports = router;

router.post("/material-request", auth("contractor"), (req, res) => {
  const { contractor_id, supplier_id, material_id } = req.body;

  const sql = `INSERT INTO material_requests
  (contractor_id, supplier_id, material_id)
  VALUES (?,?,?)`;

  db.query(sql, [contractor_id, supplier_id, material_id], (err) => {
    if (err) return res.send("Error");
    res.send("Material Request Sent");
  });
});



router.put("/application/:id", auth("contractor"), (req, res) => {
  const { status } = req.body;

  db.query(
    "UPDATE job_applications SET status=? WHERE id=?",
    [status, req.params.id],
    (err) => {
      if (err) return res.send("Error");
      res.send("Application Updated");
    }
  );
});


// const db = require("../config/db");

/* 1. Get all suppliers */
router.get("/suppliers", auth("contractor"), (req, res) => {
  db.query(
    "SELECT id, name FROM users WHERE role='supplier'",
    (err, result) => {
      if (err) return res.send("Error");
      res.json(result);
    }
  );
});

/* 2. Get materials of selected supplier */
router.get("/materials/:supplierId", auth("contractor"), (req, res) => {
  db.query(
    "SELECT id, material_name, price, quantity FROM materials WHERE supplier_id=?",
    [req.params.supplierId],
    (err, result) => {
      if (err) return res.send("Error");
      res.json(result);
    }
  );
});

/* 3. Send material request with quantity */
router.post("/material-request", auth("contractor"), (req, res) => {
  const { contractor_id, supplier_id, material_id, quantity } = req.body;

  db.query(
    `INSERT INTO material_requests 
     (contractor_id, supplier_id, material_id, quantity)
     VALUES (?,?,?,?)`,
    [contractor_id, supplier_id, material_id, quantity],
    (err) => {
      if (err) return res.send("Error");
      res.send("Material Request Sent");
    }
  );
});


router.get("/material-requests/:id", auth("contractor"), (req, res) => {
  const sql = `
    SELECT 
      m.material_name,
      mr.quantity,
      mr.status
    FROM material_requests mr
    JOIN materials m ON mr.material_id = m.id
    WHERE mr.contractor_id = ?
  `;

  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.send("Error");
    res.json(result);
  });
});



router.get("/projects/:id", auth("contractor"), (req, res) => {
  const sql = `
    SELECT 
      description,
      location,
      worker_type,
      workers_required,
      salary,
      status
    FROM jobs
    WHERE contractor_id = ?
  `;

  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.send("Error");
    res.json(result);
  });
});



// Public contractor projects
router.get("/public-projects/:id", (req, res) => {
  const sql = `
    SELECT 
      description,
      location,
      worker_type,
      workers_required,
      salary,
      status
    FROM jobs
    WHERE contractor_id = ?
  `;

  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.send("Error");
    res.json(result);
  });
});



// Get single project (for edit)
router.get("/project/:id", auth("contractor"), (req, res) => {
  db.query("SELECT * FROM jobs WHERE id=?", [req.params.id], (err, result) => {
    if (err) return res.send("Error");
    res.json(result[0]);
  });
});

// Update project
router.put("/project/:id", auth("contractor"), (req, res) => {
  const { description, location, workers_required, worker_type, salary, status } = req.body;

  const sql = `
    UPDATE jobs SET
    description=?, location=?, workers_required=?, worker_type=?, salary=?, status=?
    WHERE id=?
  `;

  db.query(
    sql,
    [description, location, workers_required, worker_type, salary, status, req.params.id],
    (err) => {
      if (err) return res.send("Error");
      res.send("Project Updated");
    }
  );
});

// Delete project
router.delete("/project/:id", auth("contractor"), (req, res) => {
  db.query("DELETE FROM jobs WHERE id=?", [req.params.id], (err) => {
    if (err) return res.send("Error");
    res.send("Project Deleted");
  });
});

// Change status only
router.put("/project-status/:id", auth("contractor"), (req, res) => {
  db.query(
    "UPDATE jobs SET status=? WHERE id=?",
    [req.body.status, req.params.id],
    (err) => {
      if (err) return res.send("Error");
      res.send("Status Updated");
    }
  );
});
