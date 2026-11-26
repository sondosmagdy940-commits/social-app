"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userNotVerified = exports.userIsVerified = exports.userAlreadyExist = exports.userNotFound = void 0;
const error_1 = require("../../lib/error/error");
exports.userNotFound = new error_1.AppError(' user not found ', 404); //404
exports.userAlreadyExist = new error_1.AppError("user already exists", 409); //409
exports.userIsVerified = new error_1.AppError(' user already is Verified', 400); //400
exports.userNotVerified = new error_1.AppError('user not Verified', 403); //403
