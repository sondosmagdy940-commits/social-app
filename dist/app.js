"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createApp = createApp;
require("./lib/DB/connection");
const express_1 = __importDefault(require("express"));
const route_1 = require("./route");
const app = (0, express_1.default)();
function createApp() {
    app.use(express_1.default.json());
    app.use('/api', route_1.router);
    return app;
}
app.listen(3000, () => {
    console.log("server is running on port 3000");
});
