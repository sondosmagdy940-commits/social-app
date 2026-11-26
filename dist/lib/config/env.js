"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.env = void 0;
const zod_1 = require("zod");
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)();
const schema = zod_1.z.object({
    PORT: zod_1.z.string().default('3000'),
    DB_URL: zod_1.z.string(),
    JWT_REFRESH_SECRET: zod_1.z.string(),
    JWT_ACCESS_SECRET: zod_1.z.string(),
    MAIL_USER: zod_1.z.string().trim().toLowerCase(),
    MAIL_PASSWORD: zod_1.z.string(),
    // GOOGLE_WEB_OAUTH_CLIENT_ID: z.string(),
    REDIS_PORT: zod_1.z.string().default('6379'),
    REDIS_HOST: zod_1.z.string(),
    REDIS_PASSWORD: zod_1.z.string(),
    MAILJET_API_KEY: zod_1.z.string(),
    MAILJET_SECRET_KEY: zod_1.z.string(),
    FROM_MAIL: zod_1.z.string().email(),
    FROM_NAME: zod_1.z.string()
});
const parsed = schema.parse(process.env);
exports.env = {
    port: Number(parsed.PORT),
    db: {
        url: parsed.DB_URL,
    },
    redis: {
        host: parsed.REDIS_HOST,
        port: Number(parsed.REDIS_PORT),
        password: parsed.REDIS_PASSWORD,
    },
    /* google: {
       webClientId: parsed.GOOGLE_WEB_OAUTH_CLIENT_ID,
       iosClientId: parsed.GOOGLE_WEB_OAUTH_CLIENT_ID,
     },*/
    nodemailer: {
        user: parsed.MAIL_USER,
        password: parsed.MAIL_PASSWORD,
    },
    Mailjet: {
        apiKey: parsed.MAILJET_API_KEY,
        apiSecret: parsed.MAILJET_SECRET_KEY,
        fromMail: parsed.FROM_MAIL,
        fromName: parsed.FROM_NAME
    },
    jwt: {
        accessSecret: parsed.JWT_ACCESS_SECRET,
        refreshSecret: parsed.JWT_REFRESH_SECRET
    }
};
