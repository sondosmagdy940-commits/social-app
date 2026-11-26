import { MailjetProvider } from "../../pkg/email/mailjet";
import { env } from "../config/env";

export const mailjetProvider= new MailjetProvider({
    fromMail:env.Mailjet.fromMail,
    fromName:env.Mailjet.fromName,
    apiKey:env.Mailjet.apiKey,
    apiSecret:env.Mailjet.apiSecret
})