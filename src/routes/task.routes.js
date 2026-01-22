const express = require('express');
const router = express.Router();

const auth = require('../middlewares/auth.middleware');
const role = require('../middlewares/role.middleware');
const controller = require('../controllers/task.controller');

router.post('/', auth, role(['MANAGER']), controller.createTask);
router.get('/', auth, role(['ADMIN', 'MANAGER', 'EMPLOYEE']), controller.listTasks);
router.put('/:id', auth, role(['MANAGER']), controller.updateTask);
router.patch('/:id/status', auth, role(['MANAGER']), controller.changeStatus);

module.exports = router;
