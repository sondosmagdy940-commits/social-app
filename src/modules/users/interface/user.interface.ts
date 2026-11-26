import { Types } from "mongoose";
import { Gender, Provider } from "../../auth/enums/enums";

export interface Iuser{
    userName: string,
    email:string,
    password:string,
    phoneNumber?: string;
    provider?:Provider,
    gender:Gender,
    isverified?:boolean,
    isPrivate: boolean;
    isDeleted?:boolean
    profilePicture?: string;
}
