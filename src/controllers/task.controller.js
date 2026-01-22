const TaskService = require('../services/task.service');
const getPagination = require('../utils/pagination');

exports.createTask = async (req, res) => {
  try {
    const task = await TaskService.createTask({
      requester: req.user,
      data: req.body,
    });
    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.listTasks = async (req, res) => {
  try {
    const pagination = getPagination(req.query);
    const tasks = await TaskService.listTasks({
      requester: req.user,
      pagination,
    });
    res.json({
      total: tasks.count,
      page: pagination.page,
      pageSize: pagination.limit,
      data: result.rows,
    });
  } catch (err) {
    res.status(403).json({ message: err.message });
  }
};

exports.updateTask = async (req, res) => {
  try {
    const task = await TaskService.updateTask({
      requester: req.user,
      taskId: Number(req.params.id),
      data: req.body,
    });
    res.json(task);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.changeStatus = async (req, res) => {
  try {
    const task = await TaskService.changeStatus({
      requester: req.user,
      taskId: Number(req.params.id),
      status: req.body.status,
    });
    res.json(task);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
