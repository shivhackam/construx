const db = require("../config/db");

exports.addMaterial = (data, cb) => {
  const sql = "INSERT INTO materials (supplier_id, material_name, price) VALUES (?,?,?)";
  db.query(sql, data, cb);
};

exports.getRequests = (supplierId, cb) => {
  const sql = `
    SELECT mr.id, m.material_name, mr.status
    FROM material_requests mr
    JOIN materials m ON mr.material_id = m.id
    WHERE mr.supplier_id = ?`;
  db.query(sql, [supplierId], cb);
};

exports.updateRequest = (status, id, cb) => {
  const sql = "UPDATE material_requests SET status=? WHERE id=?";
  db.query(sql, [status, id], cb);
};
