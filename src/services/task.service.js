const { Task, Project, User } = require('../models');

const VALID_STATUS = ['TODO', 'IN_PROGRESS', 'DONE'];

class TaskService {

    // CREATE TASK (MANAGER ONLY, OWN PROJECT)
    static async createTask({ requester, data }) {
        if (requester.role !== 'MANAGER') {
            throw new Error('Only managers can create tasks');
        }

        const project = await Project.findOne({
            where: { id: data.projectId, managerId: requester.id },
        });
        if (!project) {
            throw new Error('You are not allowed to manage this project');
        }

        const employee = await User.findByPk(data.assignedTo);
        if (!employee || employee.role !== 'EMPLOYEE') {
            throw new Error('Task must be assigned to a valid employee');
        }

        if (data.estimatedHours <= 0) {
            throw new Error('Estimated hours must be greater than zero');
        }

        return await Task.create({
            projectId: data.projectId,
            assignedTo: data.assignedTo,
            estimatedHours: data.estimatedHours,
            status: 'TODO',
            isActive: true,
        });
    }

    // LIST TASKS (ROLE BASED)
    static async listTasks({ requester, pagination }) {
        const query = {
            limit: pagination.limit,
            offset: pagination.offset,
            order: [['createdAt', 'DESC']],
        };


        if (requester.role === 'MANAGER') {
            query.include = [{
                model: Project,
                where: { managerId: requester.id },
            }];
        }
        if (requester.role === 'EMPLOYEE') {
            query.where = { assignedTo: requester.id };
        }

        // EMPLOYEE
        return Task.findAndCountAll(query);
    }

    // UPDATE TASK (MANAGER ONLY, OWN PROJECT)
    static async updateTask({ requester, taskId, data }) {
        if (requester.role !== 'MANAGER') {
            throw new Error('Only managers can update tasks');
        }

        const task = await Task.findByPk(taskId);
        if (!task) throw new Error('Task not found');

        const project = await Project.findOne({
            where: { id: task.projectId, managerId: requester.id },
        });
        if (!project) {
            throw new Error('You cannot modify this task');
        }

        if (data.assignedTo) {
            const employee = await User.findByPk(data.assignedTo);
            if (!employee || employee.role !== 'EMPLOYEE') {
                throw new Error('Invalid employee');
            }
        }

        await task.update(data);
        return task;
    }

    // CHANGE TASK STATUS (CONTROLLED)
    static async changeStatus({ requester, taskId, status }) {
        if (requester.role !== 'MANAGER') {
            throw new Error('Only managers can change task status');
        }

        if (!VALID_STATUS.includes(status)) {
            throw new Error('Invalid task status');
        }

        const task = await Task.findByPk(taskId);
        if (!task) throw new Error('Task not found');

        const project = await Project.findOne({
            where: { id: task.projectId, managerId: requester.id },
        });
        if (!project) {
            throw new Error('You cannot change this task');
        }

        // Controlled transitions
        if (task.status === 'DONE') {
            throw new Error('Completed tasks cannot be reopened');
        }

        task.status = status;
        await task.save();
        return task;
    }
}

module.exports = TaskService;
