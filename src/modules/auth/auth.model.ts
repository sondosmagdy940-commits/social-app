
import mongoose, { Schema, model } from "mongoose";

export interface IAuth {
    email: string;
    code: string;
    expiresAt: Date;
    type: "VERIFY_EMAIL" | "RESET_PASSWORD";
}

const authSchema = new Schema<IAuth>(
    {
        email: {
            type: String,
            required: true,
            trim: true,
            minlenght: 2,
            toLowerCase: true
        },

        code: {
            type: String,
            required: true
        },

        expiresAt: {
            type: Date,
            required: true
        },

        type: {
            type: String,
            enum: ["VERIFY_EMAIL", "RESET_PASSWORD"],
            required: true
        }
    },
    {
        timestamps: true
    }
);

authSchema.index(
    { expiresAt: 1 },
    { expireAfterSeconds: 0 }
);
export const Auth = model('Auth', authSchema);
