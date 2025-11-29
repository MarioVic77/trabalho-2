import express from "express";
import {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
} from "../controllers/taskController.js";

import auth from "../middlewares/authMiddleware.js";
import { validateTask } from "../middlewares/validateMiddleware.js";

const router = express.Router();

router.get("/", getTasks);
router.get("/:id", getTaskById);

router.post("/", auth, validateTask, createTask);
router.put("/:id", auth, updateTask);
router.delete("/:id", auth, deleteTask);

export default router;
