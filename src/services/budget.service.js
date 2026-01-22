const { sequelize, Project } = require('../models');

class BudgetService {

  static async projectBudgetSummary({ requester, projectId }) {

    // Access control
    if (requester.role === 'MANAGER') {
      const project = await Project.findOne({
        where: { id: projectId, managerId: requester.id },
      });
      if (!project) throw new Error('Access denied');
    }

    if (requester.role === 'EMPLOYEE') {
      throw new Error('Employees cannot view budget data');
    }

    // Cost calculation (derived from timesheets)
    const [result] = await sequelize.query(`
      SELECT 
        p.id AS project_id,
        p.name AS project_name,
        p.budget AS total_budget,
        COALESCE(SUM(t.hours * u.hourly_rate), 0) AS actual_cost
      FROM tbl_projects p
      LEFT JOIN tbl_timesheets t ON t.project_id = p.id
      LEFT JOIN tbl_users u ON u.id = t.user_id
      WHERE p.id = :projectId
      GROUP BY p.id, p.name, p.budget
    `, {
      replacements: { projectId },
    });

    if (!result.length) {
      throw new Error('Project not found');
    }

    const data = result[0];

    const remainingBudget = data.total_budget - data.actual_cost;
    const profitOrLoss = remainingBudget;

    return {
      projectId: data.project_id,
      projectName: data.project_name,
      totalBudget: data.total_budget,
      actualCost: data.actual_cost,
      remainingBudget,
      profitOrLoss,
      budgetExceeded: remainingBudget < 0,
    };
  }
}

module.exports = BudgetService;
