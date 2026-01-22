const { sequelize, Timesheet, User, Project, Task } = require('../models');
const { Op } = require('sequelize');

class ReportService {

    // 1️⃣ Employee work hours report
    static async employeeWorkHours({ requester, employeeId, pagination }) {
        if (
            requester.role === 'EMPLOYEE' &&
            Number(requester.id) !== Number(employeeId)
        ) {
            throw new Error('Access denied');
        }

        const result = await Timesheet.findAll({
            where: { userId: employeeId },
            attributes: [
                'userId',
                [sequelize.fn('SUM', sequelize.col('hours')), 'totalHours'],
            ],
            group: ['userId'],
            limit: pagination.limit,
            offset: pagination.offset,
            subQuery: false,
        });

        return result;
    }


    // 2️⃣ Project cost report
    static async projectCost({ requester, projectId }) {
        if (requester.role === 'MANAGER') {
            const project = await Project.findOne({
                where: { id: projectId, managerId: requester.id },
            });
            if (!project) throw new Error('Access denied');
        }

        const [result] = await sequelize.query(`
      SELECT 
        p.id AS project_id,
        p.name AS project_name,
        SUM(t.hours * u.hourly_rate) AS total_cost
      FROM tbl_timesheets t
      JOIN tbl_users u ON u.id = t.user_id
      JOIN tbl_projects p ON p.id = t.project_id
      WHERE p.id = :projectId
      GROUP BY p.id, p.name
    `, {
            replacements: { projectId },
        });

        return result;
    }

    // 3️⃣ Task effort vs estimate report
    static async taskEffort({ requester, projectId }) {
        if (requester.role === 'MANAGER') {
            const project = await Project.findOne({
                where: { id: projectId, managerId: requester.id },
            });
            if (!project) throw new Error('Access denied');
        }

        const [result] = await sequelize.query(`
      SELECT 
        t.id AS task_id,
        t.estimated_hours,
        COALESCE(SUM(ts.hours), 0) AS actual_hours,
        t.status
      FROM tbl_tasks t
      LEFT JOIN tbl_timesheets ts ON ts.task_id = t.id
      WHERE t.project_id = :projectId
      GROUP BY t.id
    `, {
            replacements: { projectId },
        });

        return result;
    }

    // 4️⃣ Monthly summary report
    static async monthlySummary({ requester, month, year }) {
        let whereClause = '';

        if (requester.role === 'EMPLOYEE') {
            whereClause = `AND t.user_id = ${requester.id}`;
        }

        const [result] = await sequelize.query(`
      SELECT 
        u.id AS user_id,
        u.name,
        SUM(t.hours) AS total_hours
      FROM tbl_timesheets t
      JOIN tbl_users u ON u.id = t.user_id
      WHERE EXTRACT(MONTH FROM t.work_date) = :month
        AND EXTRACT(YEAR FROM t.work_date) = :year
        ${whereClause}
      GROUP BY u.id, u.name
    `, {
            replacements: { month, year },
        });

        return result;
    }
}

module.exports = ReportService;
