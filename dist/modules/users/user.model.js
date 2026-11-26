"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
const mongoose_1 = require("mongoose");
const enums_1 = require("../auth/enums/enums");
const schema = new mongoose_1.Schema({
    userName: {
        type: String,
        required: true,
        trim: true,
        minlenght: 2,
        maxlenght: 30
    },
    password: {
        type: String,
        required: function () {
            return this.provider === enums_1.Provider.LOCAL;
        },
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        minlenght: 2,
        toLowerCase: true
    },
    provider: {
        type: Number,
        default: enums_1.Provider.LOCAL,
        enum: enums_1.Provider
    },
    gender: {
        type: Number,
        default: enums_1.Gender.MALE,
        enum: enums_1.Gender
    },
});
exports.User = (0, mongoose_1.model)('User', schema);
