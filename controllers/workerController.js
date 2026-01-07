const App = require("../models/applicationModel");

exports.viewJobs = (req, res) => {
  App.getJobs((err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
};

exports.applyJob = (req, res) => {
  const { job_id, worker_id } = req.body;

  App.applyJob([job_id, worker_id], (err) => {
    if (err) return res.status(500).send(err);
    res.send("Job Applied Successfully");
  });
};

exports.myApplications = (req, res) => {
  App.myApplications(req.params.id, (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
};
