const escapeHtml = (value) =>
    String(value).replace(/[&<>"']/g, char => {
        const map = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };
        return map[char];
    });

export const TaskView = {
    renderTasks(tasks) {
        const taskList = document.querySelector("#task-list");
        if (!tasks.length) {
            taskList.innerHTML = `<p class="muted">No hay tareas todavía. Crea la primera.</p>`;
            return;
        }
        taskList.innerHTML = tasks.map(task => `
            <article class="task">
                <div class="task-top">
                    <div>
                        <h3>${escapeHtml(task.title)}</h3>
                        <p>${escapeHtml(task.description || "Sin descripción")}</p>
                    </div>
                    <span class="status">#${task.id} · Estado: ${escapeHtml(task.status)}</span>
                </div>
                <div class="task-actions">
                    <select data-task-id="${task.id}">
                        ${["pendiente", "en progreso", "finalizada"].map(status => 
                            `<option value="${status}" ${task.status === status ? "selected" : ""}>${status}</option>`
                        ).join("")}
                    </select>
                    <button class="secondary" data-save-id="${task.id}">Guardar estado</button>
                </div>
            </article>
        `).join("");
    },
    showMessage(text, isError = false) {
        const message = document.querySelector("#message");
        message.textContent = text;
        message.style.color = isError ? "#a12b2b" : "#17663a";
    },
    setApiStatus(text, isError = false) {
        const apiStatus = document.querySelector("#api-status");
        apiStatus.textContent = text;
        apiStatus.style.background = isError ? "#fde8e8" : "#e4f7eb";
        apiStatus.style.color = isError ? "#9b2222" : "#17663a";
    }
};