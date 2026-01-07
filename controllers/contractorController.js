const Job = require("../models/jobModel");

exports.postJob = (req, res) => {
  const { contractor_id, title, location, workers_required, salary } = req.body;

  Job.createJob(
    [contractor_id, title, location, workers_required, salary],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send("Job Posted Successfully");
    }
  );
};

exports.viewApplications = (req, res) => {
  const contractorId = req.params.id;

  Job.getApplications(contractorId, (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
};
