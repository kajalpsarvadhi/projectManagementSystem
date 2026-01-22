const express = require('express');
const router = express.Router();

const auth = require('../middlewares/auth.middleware');
const role = require('../middlewares/role.middleware');
const controller = require('../controllers/project.controller');

router.post('/', auth, role(['ADMIN']), controller.createProject);
router.get('/', auth, role(['ADMIN', 'MANAGER', 'EMPLOYEE']), controller.listProjects);
router.put('/:id', auth, role(['ADMIN']), controller.updateProject);
router.patch('/:id/status', auth, role(['ADMIN']), controller.changeStatus);

module.exports = router;
