const { InMemoryTaskRepository } = require("./infrastructure/InMemoryTaskRepository");
const { TaskService } = require("./application/TaskService");
const { createTaskController } = require("./interfaces/TaskController");

function createContainer() {
    const taskRepository = new InMemoryTaskRepository();
    const taskService = new TaskService(taskRepository);
    const taskController = createTaskController(taskService);
    return { taskRepository, taskService, taskController };
}

module.exports = { createContainer };