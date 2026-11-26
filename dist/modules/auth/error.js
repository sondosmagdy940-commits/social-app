"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.invaildPassword = exports.invaildOTP = exports.otpExpired = void 0;
const error_1 = require("../../lib/error/error");
exports.otpExpired = new error_1.AppError('otp expired', 404);
exports.invaildOTP = new error_1.AppError('invalid otp ', 400);
exports.invaildPassword = new error_1.AppError('invalid password ', 400);
