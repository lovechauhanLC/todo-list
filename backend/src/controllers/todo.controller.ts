import { Response, NextFunction } from "express";
import { TodoModel } from "../models/Todo";
import { ApiError } from "../utils/ApiError";
import { AuthRequest } from "../middleware/auth";

export const createTodo = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.userId;
    if (!userId) {
      throw new ApiError(401, "Unauthorized");
    }

    const { title, description } = req.body;
    if (!title) {
      throw new ApiError(400, "Title is required");
    }

    const todo = await TodoModel.create({
      user: userId,
      title,
      description,
      completed: false
    });

    res.status(201).json(todo);
  } catch (err) {
    next(err);
  }
};

export const listTodos = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.userId;
    if (!userId) {
      throw new ApiError(401, "Unauthorized");
    }

    const todos = await TodoModel.find({ user: userId }).sort({ createdAt: -1 });
    res.json(todos);
  } catch (err) {
    next(err);
  }
};

export const updateTodo = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.userId;
    if (!userId) {
      throw new ApiError(401, "Unauthorized");
    }

    const { id } = req.params;
    const { title, description, completed } = req.body;

    const todo = await TodoModel.findOneAndUpdate(
      { _id: id, user: userId },
      { title, description, completed },
      { new: true }
    );

    if (!todo) {
      throw new ApiError(404, "Todo not found");
    }

    res.json(todo);
  } catch (err) {
    next(err);
  }
};

export const deleteTodo = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.userId;
    if (!userId) {
      throw new ApiError(401, "Unauthorized");
    }

    const { id } = req.params;

    const todo = await TodoModel.findOneAndDelete({ _id: id, user: userId });

    if (!todo) {
      throw new ApiError(404, "Todo not found");
    }

    res.json({ message: "Todo deleted" });
  } catch (err) {
    next(err);
  }
};
