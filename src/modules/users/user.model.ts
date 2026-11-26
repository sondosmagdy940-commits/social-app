import { Schema, model, HydratedDocument, Document } from "mongoose";
import { Gender, Provider } from "../auth/enums/enums";
import { Iuser } from "./interface/user.interface";

export type userDoc = HydratedDocument<Iuser>;

const schema = new Schema<Iuser>({
    userName: {
        type: String,
        required: true,
        trim: true,
        minlenght: 2,
        maxlenght: 30

    },
    password: {
        type: String,
        required: function (this) {
            return this.provider === Provider.LOCAL;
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
    isPrivate: {
        type: Boolean,
        default: false
    },
     phoneNumber: {
        type: String
    },
    provider: {
        type: Number,
        default: Provider.LOCAL,
        enum: Provider

    },
    gender: {
        type: Number,
        default: Gender.MALE,
        enum: Gender

    },

});
export const User = model('User', schema);