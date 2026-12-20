/* eslint-disable no-undef */
require("dotenv").config();
const dns = require("dns");
const cors = require("cors");

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express");
const connectDB = require("./config/db");
const cookieParser = require("cookie-parser");

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(express.json());
app.use(cookieParser());

const projectRoutes = require("./routes/ProjectRoutes");
app.use("/api/projects", projectRoutes);

const userRoutes = require("./routes/AuthRoutes");
app.use("/api/auth", userRoutes);

const startServer = async () => {
  try {
    await connectDB();

    app.listen(9090, () => {
      console.log("Server is running on port 9090");
    });
  } catch (error) {
    console.log("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
