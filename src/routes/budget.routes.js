const express = require('express');
const router = express.Router();

const auth = require('../middlewares/auth.middleware');
const role = require('../middlewares/role.middleware');
const controller = require('../controllers/budget.controller');

router.get( '/project/:projectId', auth, role(['ADMIN', 'MANAGER']), controller.projectBudgetSummary );

module.exports = router;
