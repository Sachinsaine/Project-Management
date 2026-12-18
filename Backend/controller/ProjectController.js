/* eslint-disable no-undef */
const Project = require("../models/Project");

const createProject = async (req, res) => {
  try {
    const {
      name,
      description,
      teamMembers,
      status,
      priority,
      startDate,
      dueDate,
      budget,
    } = req.body;

    if (!name || !description || !startDate || !dueDate) {
      return res.status(400).json({
        message: "Please provide all required fields",
      });
    }

    const project = await Project.create({
      name,
      description,
      owner: req.user.id,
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
    return res.status(500).json({
      message: "Failed to create project",
      error: error.message,
    });
  }
};

const getAllProjects = async (req, res) => {
  try {
    const projects = await Project.find({ owner: req.user.id });

    if (projects.length === 0) {
      return res.status(400).json({
        message: "Projects not found!",
      });
    }

    return res.status(200).json({
      message: "Projects fetched successfully",
      totalProjects: projects.length,
      projects,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch projects",
      error: error.message,
    });
  }
};

const getProjectById = async (req, res) => {
  try {
    const projectId = req.params.id;

    const project = await Project.findOne({
      _id: projectId,
      owner: req.user.id,
    });

    if (!project) {
      return res.status(404).json({
        message: "Project not found!",
      });
    }

    return res.status(200).json({
      message: "Project fetched successfully",
      project,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch project",
      error: error.message,
    });
  }
};

const updateProject = async (req, res) => {
  try {
    const projectId = req.params.id;

    const updatedProject = await Project.findOneAndUpdate(
      {
        _id: projectId,
        owner: req.user.id,
      },
      {
        name: req.body.name,
        description: req.body.description,
        status: req.body.status,
        priority: req.body.priority,
        startDate: req.body.startDate,
        dueDate: req.body.dueDate,
        budget: req.body.budget,
        teamMembers: req.body.teamMembers,
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!updatedProject) {
      return res.status(404).json({
        message: "Project not found!",
      });
    }

    return res.status(200).json({
      message: "Project updated successfully",
      project: updatedProject,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to update project",
      error: error.message,
    });
  }
};

const deleteProject = async (req, res) => {
  try {
    const projectId = req.params.id;

    if (!projectId) {
      return res.status(404).json({
        message: "Project Id not found!",
      });
    }

    const deletedProject = await Project.findOneAndDelete({
      _id: projectId,
      owner: req.user.id,
    });

    if (!deletedProject) {
      return res.status(404).json({
        message: "Project not found!",
      });
    }

    return res.status(200).json({
      message: "Project deleted successfully",
      project: deletedProject,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to delete project",
      error: error.message,
    });
  }
};
module.exports = {
  createProject,
  getAllProjects,
  getProjectById,
  updateProject,
  deleteProject,
};
