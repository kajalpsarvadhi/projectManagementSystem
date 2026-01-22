const express = require('express');
const router = express.Router();
const { Project, User } = require('../models');

router.get('/test-projects', async (req, res) => {
  try {
    const projects = await Project.findAll({
      include: [{ model: User, as: 'manager' }],
    });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
