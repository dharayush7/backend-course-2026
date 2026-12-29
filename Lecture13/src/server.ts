import express from "express";

// Initialise express application
const app = express();

// Handeling /hello routes
app.get("/hello", (req, res) => {
  res.end("Hello World2");
});

app.get("/health", (req, res) => {
  res.end("All is good");
});

// Listening the server
app.listen(8080, () => {
  console.log("Server is running");
});
