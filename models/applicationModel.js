const db = require("../config/db");

exports.applyJob = (data, callback) => {
  const sql = "INSERT INTO job_applications (job_id, worker_id) VALUES (?,?)";
  db.query(sql, data, callback);
};

exports.getJobs = (callback) => {
  const sql = `
    SELECT id, description, location, worker_type, salary 
    FROM jobs
  `;
  db.query(sql, callback);
};

exports.myApplications = (workerId, callback) => {
  const sql = `
    SELECT j.title, a.status
    FROM job_applications a
    JOIN jobs j ON a.job_id = j.id
    WHERE a.worker_id = ?`;
  db.query(sql, [workerId], callback);
};
