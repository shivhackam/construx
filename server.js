const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("ConstruxFlow Server Running");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});

const authRoutes = require("./routes/auth");
app.use("/auth", authRoutes);

const contractorRoutes = require("./routes/contractor");
const workerRoutes = require("./routes/worker");

app.use("/contractor", contractorRoutes);
app.use("/worker", workerRoutes);
const supplierRoutes = require("./routes/supplier");
app.use("/supplier", supplierRoutes);


const adminRoutes = require("./routes/admin");
app.use("/admin", adminRoutes);


app.use(express.static("public"));
