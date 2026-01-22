const ReportService = require('../services/report.service');
const getPagination = require('../utils/pagination');

exports.employeeWorkHours = async (req, res) => {
  try {
    const pagination = getPagination(req.query);
    const data = await ReportService.employeeWorkHours({
      requester: req.user,
      employeeId: Number(req.params.employeeId),
      pagination,
    });
    res.json({
      page: pagination.page,
      pageSize: pagination.limit,
      data,
    });
  } catch (err) {
    res.status(403).json({ message: err.message });
  }
};

exports.projectCost = async (req, res) => {
  try {
    const data = await ReportService.projectCost({
      requester: req.user,
      projectId: Number(req.params.projectId),
    });
    res.json(data);
  } catch (err) {
    res.status(403).json({ message: err.message });
  }
};

exports.taskEffort = async (req, res) => {
  try {
    const data = await ReportService.taskEffort({
      requester: req.user,
      projectId: Number(req.params.projectId),
    });
    res.json(data);
  } catch (err) {
    res.status(403).json({ message: err.message });
  }
};

exports.monthlySummary = async (req, res) => {
  try {
    const data = await ReportService.monthlySummary({
      requester: req.user,
      month: Number(req.query.month),
      year: Number(req.query.year),
    });
    res.json(data);
  } catch (err) {
    res.status(403).json({ message: err.message });
  }
};
