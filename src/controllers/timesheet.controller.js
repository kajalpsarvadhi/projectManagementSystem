const TimesheetService = require('../services/timesheet.service');
const getPagination = require('../utils/pagination');

exports.logTime = async (req, res) => {
  try {
    const timesheet = await TimesheetService.logTime({
      userId: req.user.id,
      taskId: req.body.taskId,
      workDate: req.body.workDate,
      hours: req.body.hours,
      description: req.body.description,
    });

    res.status(201).json(timesheet);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.listTimesheets = async (req, res) => {
  try {
    const pagination = getPagination(req.query);

    const result = await TimesheetService.listTimesheets({
      requester: req.user,
      pagination,
    });

    res.json({
      total: result.count,
      page: pagination.page,
      pageSize: pagination.limit,
      data: result.rows,
    });
  } catch (err) {
    res.status(403).json({ message: err.message });
  }
};
