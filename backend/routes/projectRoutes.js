const express = require("express");
const router = express.Router();
const {
  getProjects,
  getProjectStats,
  createProject,
  updateProject,
  deleteProject,
} = require("../controllers/projectController");

// Note: /stats MUST come before /:id so Express doesn't treat "stats" as an ID
router.get("/stats", getProjectStats);

router.route("/").get(getProjects).post(createProject);

router.route("/:id").put(updateProject).delete(deleteProject);

module.exports = router;
