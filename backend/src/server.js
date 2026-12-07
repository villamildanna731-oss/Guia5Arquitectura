const express = require("express");
const cors = require("cors");
const { createContainer } = require("./container");
const { createTaskRoutes } = require("./interfaces/TaskRoutes");

const app = express();
const port = process.env.PORT || 3000;
const { taskController } = createContainer();

app.use(cors());
app.use(express.json());
app.get("/api/health", (req, res) => res.json({ status: "ok" }));
app.use("/api/tasks", createTaskRoutes(taskController));

app.use((error, req, res, next) => {
    res.status(error.statusCode || 500).json({ error: error.message || "Error interno del servidor" });
});

app.listen(port, () => console.log(`API lista en http://localhost:${port}`));