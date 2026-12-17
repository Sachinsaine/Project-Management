/* eslint-disable no-undef */
const express = require("express");
const router = express.Router();

const { createProject } = require("../controller/ProjectController");

router.post("/", createProject);

module.exports = router;
