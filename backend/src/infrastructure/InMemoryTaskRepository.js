const { Task } = require("../domain/Task");

class InMemoryTaskRepository {
    constructor() {
        this.tasks = [
            new Task({ id: 1, title: "Analizar el proyecto base", status: "en progreso" }),
            new Task({ id: 2, title: "Diseñar la arquitectura", status: "pendiente" })
        ];
        this.nextId = 3;
    }

    async findAll() {
        return [...this.tasks];
    }

    async create(data) {
        const task = new Task({ ...data, id: this.nextId++ });
        this.tasks.push(task);
        return task;
    }

    async findById(id) {
        return this.tasks.find(task => task.id === Number(id));
    }

    async updateStatus(id, status) {
        const task = await this.findById(id);
        if (!task) return null;
        task.status = status;
        return task;
    }
}

module.exports = { InMemoryTaskRepository };