const BudgetService = require('../services/budget.service');

exports.projectBudgetSummary = async (req, res) => {
  try {
    const data = await BudgetService.projectBudgetSummary({
      requester: req.user,
      projectId: Number(req.params.projectId),
    });
    res.json(data);
  } catch (err) {
    res.status(403).json({ message: err.message });
  }
};
