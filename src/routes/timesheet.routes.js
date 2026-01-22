const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth.middleware');
const role = require('../middlewares/role.middleware');
const controller = require('../controllers/timesheet.controller');

router.post('/', auth , role(['EMPLOYEE']),controller.logTime);

router.get('/', auth, role(['ADMIN', 'MANAGER', 'EMPLOYEE']), controller.listTimesheets );


// router.post('/', auth, (req, res) => {
//   res.json({ message: 'Auth passed', user: req.user });
// });


// router.post('/', (req, res) => {
//   res.json({ message: 'Timesheet route reached' });
// });

module.exports = router;
