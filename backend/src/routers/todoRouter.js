import express from "express";
import { createTodo, deleteTodo, getAllTodos, getTodoById, paginateTodos, updateTodo } from "../controllers/todoController.js";
import hasToken from "../middlewares/hasToken.js";
import { todoValidationSchema, validateTodo } from "../validators/todoValidation.js";

const todoRouter = express.Router();

todoRouter.post("/create", hasToken, validateTodo(todoValidationSchema), createTodo);
todoRouter.get("/getAll", hasToken, getAllTodos);
todoRouter.get("/getById/:id", getTodoById);
todoRouter.put("/update/:id", hasToken, validateTodo(todoValidationSchema), updateTodo);
todoRouter.delete("/delete/:id", hasToken, deleteTodo);
todoRouter.get("/paginate", hasToken, paginateTodos);

export default todoRouter;