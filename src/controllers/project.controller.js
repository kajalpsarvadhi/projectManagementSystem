const ProjectService = require('../services/project.service');
const getPagination = require('../utils/pagination');

exports.createProject = async (req, res) => {
    try {
        const project = await ProjectService.createProject({
            requester: req.user,
            data: req.body,
        });
        res.status(201).json(project);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

exports.listProjects = async (req, res) => {
    try {
        const pagination = getPagination(req.query);
        const projects = await ProjectService.listProjects({
            requester: req.user,
            pagination,
        });
        res.json({
            total: projects.count,
            page: pagination.page,
            pageSize: pagination.limit,
            data: result.rows,
        });
    } catch (err) {
        res.status(403).json({ message: err.message });
    }
};

exports.updateProject = async (req, res) => {
    try {
        const project = await ProjectService.updateProject({
            requester: req.user,
            projectId: Number(req.params.id),
            data: req.body,
        });
        res.json(project);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

exports.changeStatus = async (req, res) => {
    try {
        const project = await ProjectService.changeStatus({
            requester: req.user,
            projectId: Number(req.params.id),
            status: req.body.status,
        });
        res.json(project);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};
