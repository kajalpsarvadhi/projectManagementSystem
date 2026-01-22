const express = require('express');
const router = express.Router();

const auth = require('../middlewares/auth.middleware');
const role = require('../middlewares/role.middleware');
const controller = require('../controllers/report.controller');

router.get(
  '/employee/:employeeId',
  auth,
  role(['ADMIN', 'MANAGER', 'EMPLOYEE']),
  controller.employeeWorkHours
);

router.get(
  '/project-cost/:projectId',
  auth,
  role(['ADMIN', 'MANAGER']),
  controller.projectCost
);

router.get(
  '/task-effort/:projectId',
  auth,
  role(['ADMIN', 'MANAGER']),
  controller.taskEffort
);

router.get(
  '/monthly',
  auth,
  role(['ADMIN', 'MANAGER', 'EMPLOYEE']),
  controller.monthlySummary
);

module.exports = router;
