const { Project, User } = require('../models');

class ProjectService {

    // CREATE PROJECT (ADMIN ONLY)
    static async createProject({ requester, data }) {
        if (requester.role !== 'ADMIN') {
            throw new Error('Only admin can create projects');
        }

        const manager = await User.findByPk(data.managerId);
        if (!manager || manager.role !== 'MANAGER') {
            throw new Error('Invalid manager');
        }

        if (data.budget <= 0) {
            throw new Error('Budget must be greater than zero');
        }

        if (new Date(data.startDate) > new Date(data.endDate)) {
            throw new Error('Start date cannot be after end date');
        }

        return await Project.create({
            name: data.name,
            budget: data.budget,
            status: 'ONGOING',
            startDate: data.startDate,
            endDate: data.endDate,
            managerId: data.managerId,
        });
    }

    // LIST PROJECTS (ROLE BASED)
    static async listProjects({ requester,pagination }) {
        const query = {
            limit: pagination.limit,
            offset: pagination.offset,
            order: [['createdAt', 'DESC']],
        };

        if (requester.role === 'MANAGER') {
            query.where = { managerId: requester.id };
        }

        // EMPLOYEE → read-only
        return Project.findAndCountAll(query);
    }

    // UPDATE PROJECT (ADMIN ONLY)
    static async updateProject({ requester, projectId, data }) {
        if (requester.role !== 'ADMIN') {
            throw new Error('Only admin can update projects');
        }

        const project = await Project.findByPk(projectId);
        if (!project) throw new Error('Project not found');

        if (data.managerId) {
            const manager = await User.findByPk(data.managerId);
            if (!manager || manager.role !== 'MANAGER') {
                throw new Error('Invalid manager');
            }
        }

        await project.update(data);
        return project;
    }

    // CHANGE PROJECT STATUS (ADMIN ONLY)
    static async changeStatus({ requester, projectId, status }) {
        if (requester.role !== 'ADMIN') {
            throw new Error('Only admin can change project status');
        }

        if (!['ONGOING', 'COMPLETED'].includes(status)) {
            throw new Error('Invalid status');
        }

        const project = await Project.findByPk(projectId);
        if (!project) throw new Error('Project not found');

        project.status = status;
        await project.save();

        return project;
    }
}

module.exports = ProjectService;
