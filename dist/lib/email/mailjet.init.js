"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mailjetProvider = void 0;
const mailjet_1 = require("../../pkg/email/mailjet");
const env_1 = require("../config/env");
exports.mailjetProvider = new mailjet_1.MailjetProvider({
    fromMail: env_1.env.Mailjet.fromMail,
    fromName: env_1.env.Mailjet.fromName,
    apiKey: env_1.env.Mailjet.apiKey,
    apiSecret: env_1.env.Mailjet.apiSecret
});
