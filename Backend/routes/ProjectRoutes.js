/* eslint-disable no-undef */
const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/AuthMiddleware");
const {
  createProject,
  getAllProjects,
  getProjectById,
  updateProject,
  deleteProject,
} = require("../controller/ProjectController");

router.post("/", verifyToken, createProject);
router.get("/", verifyToken, getAllProjects);
router.get("/:id", verifyToken, getProjectById);
router.put("/:id", verifyToken, updateProject);
router.delete("/:id", verifyToken, deleteProject);

module.exports = router;
