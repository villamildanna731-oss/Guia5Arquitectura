function createTaskController(service) {
    return {
        async list(req, res, next) {
            try {
                const tasks = await service.listTasks();
                res.json(tasks);
            } catch (error) {
                next(error);
            }
        },
        async create(req, res, next) {
            try {
                const task = await service.createTask(req.body || {});
                res.status(201).json(task);
            } catch (error) {
                next(error);
            }
        },
        async updateStatus(req, res, next) {
            try {
                const task = await service.changeStatus(req.params.id, req.body?.status);
                res.json(task);
            } catch (error) {
                next(error);
            }
        }
    };
}

module.exports = { createTaskController };