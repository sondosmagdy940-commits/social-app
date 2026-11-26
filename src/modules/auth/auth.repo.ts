import { User } from "../users/user.model";
import { Auth } from "./auth.model";


export class AuthRepository {

    async createOTP(data: {
        email: string;
        code: string;
        expiresAt: Date;
        type: "VERIFY_EMAIL" | "RESET_PASSWORD";
    }) {
        return await Auth.create(data);
    }

    async findOTP(email: string, code: string) {
        return await Auth.findOne({
            email,
            code,
            type: "VERIFY_EMAIL",
            expiresAt: { $gt: new Date() }
        });
    }

    async deleteOTP(email: string) {
        return await Auth.deleteMany({
            email,
            type: "VERIFY_EMAIL"
        });
    }

    
}
