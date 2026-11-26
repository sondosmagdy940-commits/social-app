"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.globalErrorHandller = globalErrorHandller;
function globalErrorHandller(error, req, res, _next) {
    if (error.isOperational) {
        res.json({
            message: error.message,
            success: false,
            stack: error.stack
        });
    }
    return res.status(500).json({
        error: "something was wrong",
        success: false
    });
}
