import express from "express";

const app = express();

interface Task {
  id: number;
  description: string;
  isComplete: boolean;
}

const tasks: Task[] = [];

app.use(express.json());

app.get("/task", (req, res) => {
  res.json({ tasks });
});

app.post("/task", (req, res) => {
  const description = req.body.description as string | null | undefined;

  if (!description) {
    res.status(400).json({
      message: "invalid description",
    });
    return;
  }

  tasks.push({
    id: tasks.length + 1,
    description,
    isComplete: false,
  });

  res.status(201).json({
    message: "Task saved",
  });
});

app.get("/task/:id", (req, res) => {
  const taskId = Number(req.params.id);

  if (isNaN(taskId)) {
    res.status(400).json({
      message: "id invalid",
    });
  }

  const task = tasks.find((val) => val.id === taskId);

  if (!task) {
    res.status(404).json({
      message: "Task not found",
    });

    return;
  }

  res.json({ task });
});

app.listen(8080, () => {
  console.log("server is running on port 8080");
});
