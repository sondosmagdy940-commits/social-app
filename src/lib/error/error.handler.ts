import { NextFunction ,Response,Request} from "express"
import { AppError } from "./error"

export function globalErrorHandller(error:AppError, req:Request, res:Response, _next:NextFunction) {
  if (error.isOperational) {
    res.json({
      message: error.message,
      success: false,
      stack: error.stack
    })
  }
  return res.status(500).json({
    error: "something was wrong",
    success: false
  })
}