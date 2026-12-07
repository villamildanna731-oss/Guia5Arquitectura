import { taskApiClient } from "../api/taskApiClient.js";
import { TaskView } from "../views/TaskView.js";

export function initTaskController() {
    const form = document.querySelector("#task-form");
    const titleInput = document.querySelector("#title");
    const descriptionInput = document.querySelector("#description");

    async function loadTasks() {
        try {
            const tasks = await taskApiClient.listTasks();
            TaskView.renderTasks(tasks);
            TaskView.setApiStatus("API conectada");
        } catch (error) {
            TaskView.setApiStatus("API no disponible", true);
            TaskView.showMessage(`${error.message}. Verifica que el backend esté iniciado.`, true);
        }
    }

    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        TaskView.showMessage("");
        try {
            await taskApiClient.createTask({
                title: titleInput.value,
                description: descriptionInput.value
            });
            form.reset();
            TaskView.showMessage("Tarea creada correctamente.");
            await loadTasks();
        } catch (error) {
            TaskView.showMessage(error.message, true);
        }
    });

    document.querySelector("#refresh").addEventListener("click", loadTasks);

    document.querySelector("#task-list").addEventListener("click", async (event) => {
        const button = event.target.closest("[data-save-id]");
        if (!button) return;
        const id = button.dataset.saveId;
        const select = document.querySelector(`[data-task-id="${id}"]`);
        try {
            await taskApiClient.updateStatus(id, select.value);
            await loadTasks();
        } catch (error) {
            TaskView.showMessage(error.message, true);
        }
    });

    loadTasks();
}