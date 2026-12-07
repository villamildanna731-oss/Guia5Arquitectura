class Task {
    constructor({ id, title, description = "", status = "pendiente", createdAt }) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.status = status;
        this.createdAt = createdAt || new Date().toISOString();
    }
}

module.exports = { Task };