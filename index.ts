import express from "express";
import "dotenv/config";
import mongoose from "mongoose";
import cors from "cors";
import db from "./Kambaz/Database";
import UserRoutes from "./Kambaz/Users/routes";
import Lab5 from "./Lab5/index";
import Hello from "./Hello";
import "dotenv/config";
import session from "express-session";
import CourseRoutes from "./Kambaz/Courses/routes";
import ModuleRoutes from "./Kambaz/Modules/routes";
import AssignmentRoutes from "./Kambaz/Assignments/routes";
import EnrollmentRoutes from "./Kambaz/Enrollments/routes";
import QuizRoutes from "./Kambaz/Quizzes/Quiz/routes";
import AttemptsRoutes from "./Kambaz/Quizzes/Attempts/routes";
import TodosRoutes from "./Lab6/todo/routes";

const CONNECTION_STRING =
  process.env.DATABASE_CONNECTION_STRING ||
  "mongodb://127.0.0.1:27017/kambaz";
await mongoose.connect(CONNECTION_STRING);

const app = express();
app.use(cors({
  credentials: true,
  origin: process.env.CLIENT_URL || "http://localhost:3000",
}));
const sessionOptions: session.SessionOptions = {
  secret: process.env.SESSION_SECRET || "kambaz",
  resave: false,
  saveUninitialized: false,
};
if (process.env.SERVER_ENV !== "development") {
  sessionOptions.proxy = true;
  sessionOptions.cookie = {
    sameSite: "none",
    secure: true,
  };
}
app.use(session(sessionOptions));
app.use(express.json());

UserRoutes(app);
CourseRoutes(app);
ModuleRoutes(app);
QuizRoutes(app);
AttemptsRoutes(app);
AssignmentRoutes(app);
EnrollmentRoutes(app);

app.get("/lab6/connection", (req, res) => {
  const { readyState, name, host, port } = mongoose.connection;
  const states = ["disconnected", "connected", "connecting", "disconnecting"];
  res.json({ readyState, status: states[readyState], name, host, port });
});

app.get("/lab6/status", (req, res) => {
  const { readyState, name, host, port } = mongoose.connection;
  const states = ["disconnected", "connected", "connecting", "disconnecting"];
  const hasConnectionString = process.env.DATABASE_CONNECTION_STRING !== undefined
  res.json({ 
    mongo: readyState === 1 && hasConnectionString,
    database: mongoose.connection.name,
    note: hasConnectionString
      ? "DATABASE_CONNECTION_STRING set" 
      :  "DATABASE_CONNECTION_STRING not set", 
    status: states[readyState], name, host, port });
});

TodosRoutes(app);
Lab5(app);
Hello(app);
app.listen(process.env.PORT || 4000);
