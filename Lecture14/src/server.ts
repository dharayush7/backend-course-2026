import express from "express";

const app = express();

interface Task {
  id: number;
  message: string;
  isComplete: boolean;
}

const tasks: Task[] = [];

// Middleware - Data json parse karna
app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({
    message: "Srever is good",
  });
});

// All task get
app.get("/task", (req, res) => {
  res.json({ tasks: tasks });
});

app.get("/task/:id", (req, res) => {
  const taskId = Number(req.params.id);

  if (isNaN(taskId)) {
    res.status(400).json({
      message: "Id should a valid number",
    });
    return;
  }

  if (taskId < 1) {
    res.status(400).json({
      message: "Id should a valid number",
    });
    return;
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

// Post route - task create
app.post("/task", (req, res) => {
  const message = req.body?.message as string | null | undefined;

  if (!message) {
    res.status(404).json({
      message: "message is undefined",
    });
    return;
  }

  tasks.push({
    message,
    id: tasks.length + 1,
    isComplete: false,
  });

  res.status(201).json({
    message: "Task created",
  });
});

app.listen(8080, () => {
  console.log(`Server is running on PORT: 8080`);
});
