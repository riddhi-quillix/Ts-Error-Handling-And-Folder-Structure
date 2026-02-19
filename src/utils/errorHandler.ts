import { Request, Response, NextFunction } from "express";
import ErrorResponse from "../utils/ErrorResponse";
import giveResponse from "../utils/giveResponse";

const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let error = { ...err };
  error.message = err.message;

  if (err.name === "CastError") {
    const message = `Resource not found`;
    error = new ErrorResponse(message, 404);
  }

  if (err.code === 11000) {
    const message = "Duplicate field value entered";
    error = new ErrorResponse(message, 400);
  }

  if (err.name === "TypeError") {
    const message = "Bad request";
    error = new ErrorResponse(message, 400);
  }

  if (err.name === "ValidationError") {
    const message = Object.values(err.errors).map((val: any) => val.message);
    error = new ErrorResponse(message.join(", "), 400);
  }

  // ✅ Do NOT explicitly type the return — Express is okay with sending a response
  giveResponse(
    res,
    error.statusCode || 500,
    false,
    error.message || "Server Error"
  );
};

export default errorHandler;
