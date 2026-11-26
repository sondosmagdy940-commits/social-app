"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.router = void 0;
const express_1 = require("express");
exports.router = (0, express_1.Router)();
exports.router.use('/auth');
exports.router.use('/user');
exports.router.use('/post');
exports.router.use('/comment');
