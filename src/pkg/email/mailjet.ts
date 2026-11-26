import Mailjet from "node-mailjet";
interface IMailjetconfig{
    apiKey:string,
    apiSecret:string,
    fromName:string,
    fromMail:string

}
export class MailjetProvider {
    private client:Mailjet;
    private readonly fromMail:string;
    private readonly fromName: string;
    constructor(config:IMailjetconfig) {
        this.client = new Mailjet({
            apiKey: config.apiKey,
            apiSecret: config.apiSecret
        });
        this.fromMail=config.fromMail;
        this.fromName=config.fromName;


    }
    async sendMail(email:string, subject:string, html:string) {
        await this.client.post('send', { version: 'v3.1' }).request({
            Messages: [
                {
                    From: {
                        Email: this.fromMail,
                        Name: this.fromName,
                    },
                    To: [
                        {
                            Email: email,
                        },
                    ],
                    Subject: subject,
                    HTMLPart:html
                },
            ],
        })

    }
}