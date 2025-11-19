import { Router } from "express";
import { authRequired } from "../middleware/auth";
import { createTodo, listTodos, updateTodo, deleteTodo } from "../controllers/todo.controller";

const router = Router();

router.use(authRequired);

router.get("/", listTodos);
router.post("/", createTodo);
router.put("/:id", updateTodo);
router.delete("/:id", deleteTodo);

export default router;
