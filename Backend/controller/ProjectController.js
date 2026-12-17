/* eslint-disable no-undef */
const Project = require("../models/Project");
const createProject = async (req, res) => {
  try {
    const {
      name,
      description,
      owner,
      teamMembers,
      status,
      priority,
      startDate,
      dueDate,
      budget,
    } = req.body;

    if (!name || !description || !!owner || !startDate || !dueDate) {
      return res.status(400).json({
        message: "Please provide all required fields",
      });
    }

    const project = await Project.create({
      name,
      description,
      owner,
      teamMembers,
      status,
      priority,
      startDate,
      dueDate,
      budget,
    });

    return res.status(201).json({
      message: "Project created successfully",
      project,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create project",
      error: error.message,
    });
  }
};

module.exports = { createProject };
