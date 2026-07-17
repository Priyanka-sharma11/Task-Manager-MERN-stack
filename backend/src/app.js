const express = require("express");
const authRoutes = require("./routes/auth.routes");
const taskRoutes = require("./routes/task.routes");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const errorHandler = require("./middleware/error.middleware");


const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

app.use(cors({
    origin: "https://task-manager-mern-stack-eight.vercel.app",
    credentials: true,
    methods: ["GET","POST","PUT","DELETE","OPTIONS"],
    allowedHeaders: ["Content-Type","Authorization"],
}));

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
  });
});

app.use(errorHandler)
 
module.exports = app;

