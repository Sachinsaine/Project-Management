/* eslint-disable no-undef */
const express = require("express");

const app = express();

app.use(express.json());

const projectRoutes = require("./routes/ProjectRoutes");
app.use("/api/projects", projectRoutes);

app.listen(9090, () => {
  console.log("Server is running on port 9090");
});
