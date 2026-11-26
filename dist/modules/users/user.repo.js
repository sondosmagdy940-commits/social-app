"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userRepository = exports.UserRepository = void 0;
const abstract_repository_1 = require("../../lib/DB/abstract.repository");
const user_model_1 = require("./user.model");
class UserRepository extends abstract_repository_1.abstractRepository {
    constructor() {
        super(user_model_1.User);
    }
    async findByEmail(email) {
        return user_model_1.User.findOne({ email: email });
    }
}
exports.UserRepository = UserRepository;
exports.userRepository = new UserRepository();
