const express = require("express");
const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

const authRoutes = require("./routes/authRoutes");
const companyRoutes = require("./routes/companyRoutes");
const dataRoutes = require("./routes/dataRoutes");
const formulaRoutes = require("./routes/formulaRoutes");
const reportRoutes = require("./routes/reportRoutes");
const teamworkRoutes = require("./routes/teamworkRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/company", companyRoutes);
app.use("/api/data", dataRoutes);
app.use("/api/formula", formulaRoutes);
app.use("/api/report", reportRoutes);
app.use("/api/teamwork", teamworkRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});