const db = require("../config/db");

exports.createJob = (data, callback) => {
  const sql = `INSERT INTO jobs 
  (contractor_id,title,location,workers_required,salary) 
  VALUES (?,?,?,?,?)`;
  db.query(sql, data, callback);
};

exports.getApplications = (contractorId, callback) => {
  const sql = `
    SELECT 
      a.id AS application_id,
      j.description,
      u.name,
      a.status
    FROM job_applications a
    JOIN jobs j ON a.job_id = j.id
    JOIN users u ON a.worker_id = u.id
    WHERE j.contractor_id = ?
  `;
  db.query(sql, [contractorId], callback);
};
