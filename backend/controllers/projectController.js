const Project = require("../models/Project");

// @desc    Get all projects (supports ?status= filter)
// @route   GET /api/projects
const getProjects = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status && req.query.status !== "All") {
      filter.status = req.query.status;
    }

    const projects = await Project.find(filter).sort({ createdAt: -1 });
    res
      .status(200)
      .json({ success: true, count: projects.length, data: projects });
  } catch (error) {
    next(error);
  }
};

// @desc    Get dashboard summary stats
// @route   GET /api/projects/stats
const getProjectStats = async (req, res, next) => {
  try {
    const projects = await Project.find();
    const now = new Date();

    const stats = projects.reduce(
      (acc, proj) => {
        acc.totalProjects += 1;
        if (proj.status !== "Completed") acc.activeProjects += 1;

        if (proj.isPaid) {
          acc.paidRevenue += proj.budget;
        } else {
          acc.pendingRevenue += proj.budget;
          if (new Date(proj.deadline) < now) {
            acc.overdueCount += 1;
          }
        }
        return acc;
      },
      {
        totalProjects: 0,
        activeProjects: 0,
        paidRevenue: 0,
        pendingRevenue: 0,
        overdueCount: 0,
      },
    );

    res.status(200).json({ success: true, data: stats });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new project
// @route   POST /api/projects
const createProject = async (req, res, next) => {
  try {
    const project = await Project.create(req.body);
    res.status(201).json({ success: true, data: project });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a project (details, status, or isPaid toggle)
// @route   PUT /api/projects/:id
const updateProject = async (req, res, next) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!project) {
      res.status(404);
      throw new Error("Project not found");
    }

    res.status(200).json({ success: true, data: project });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a project
// @route   DELETE /api/projects/:id
const deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);

    if (!project) {
      res.status(404);
      throw new Error("Project not found");
    }

    res.status(200).json({ success: true, message: "Project deleted" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProjects,
  getProjectStats,
  createProject,
  updateProject,
  deleteProject,
};
