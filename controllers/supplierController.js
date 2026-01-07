const Material = require("../models/materialModel");

exports.addMaterial = (req, res) => {
  const { supplier_id, material_name, price } = req.body;
  Material.addMaterial([supplier_id, material_name, price], (err) => {
    if (err) return res.status(500).send(err);
    res.send("Material Added");
  });
};

exports.viewRequests = (req, res) => {
  Material.getRequests(req.params.id, (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
};

exports.updateRequest = (req, res) => {
  const { status } = req.body;
  Material.updateRequest(status, req.params.id, (err) => {
    if (err) return res.status(500).send(err);
    res.send("Request Updated");
  });
};
