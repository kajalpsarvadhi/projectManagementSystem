const { Timesheet, Task, Project, User, Sequelize } = require('../models');
const { Op } = Sequelize;

const DAILY_HOUR_LIMIT = 10;

class TimesheetService {
    static async logTime({ userId, taskId, workDate, hours, description }) {
        // 1️⃣ User must be active
        const user = await User.findByPk(userId);
        if (!user || !user.isActive) {
            throw new Error('Inactive or invalid user');
        }

        // 2️⃣ Task must exist & be assigned to user
        const task = await Task.findByPk(taskId);
        if (!task || task.assignedTo !== userId) {
            throw new Error('Task not assigned to this user');
        }

        // 3️⃣ Task must be active & not DONE
        if (!task.isActive || task.status === 'DONE') {
            throw new Error('Cannot log time on inactive or completed task');
        }

        // 4️⃣ Project must exist & be active
        const project = await Project.findByPk(task.projectId);
        if (!project || project.status !== 'ONGOING') {
            throw new Error('Project is not active');
        }

        // 5️⃣ Date validation
        const today = new Date().toISOString().split('T')[0];
        if (workDate > today) {
            throw new Error('Cannot log time for future dates');
        }

        // 6️⃣ Hours validation
        if (hours <= 0) {
            throw new Error('Logged hours must be greater than zero');
        }

        // 7️⃣ Daily hour limit check
        const dailyTotal = await Timesheet.sum('hours', {
            where: {
                userId,
                workDate,
            },
        });

        if ((dailyTotal || 0) + hours > DAILY_HOUR_LIMIT) {
            throw new Error('Daily working hour limit exceeded');
        }

        // 8️⃣ Upsert logic (handle duplicates)
        const [timesheet, created] = await Timesheet.findOrCreate({
            where: {
                userId,
                taskId,
                workDate,
            },
            defaults: {
                projectId: task.projectId,
                hours,
                description,
            },
        });

        if (!created) {
            timesheet.hours += hours;
            if (description) {
                timesheet.description = description;
            }
            await timesheet.save();
        }

        return timesheet;
    }

    static async listTimesheets({ requester, pagination }) {
        const query = {
            limit: pagination.limit,
            offset: pagination.offset,
            order: [['workDate', 'DESC']],
        };

        if (requester.role === 'EMPLOYEE') {
            query.where = { userId: requester.id };
        }

        if (requester.role === 'MANAGER') {
            query.include = [{
                model: Project,
                where: { managerId: requester.id },
            }];
        }

        return Timesheet.findAndCountAll(query);
    }

}

module.exports = TimesheetService;
