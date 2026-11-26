"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const abstract_repository_1 = require("../../lib/DB/abstract.repository");
const model_post_1 = require("./model.post");
class postRepoSitory extends abstract_repository_1.abstractRepository {
    constructor() {
        super(model_post_1.Post);
    }
}
exports.default = new postRepoSitory();
