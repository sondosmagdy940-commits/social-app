import { Iuser } from "../../modules/users/interface/user.interface";

declare module 'express-serve-static-core'{
    interface Request{
        user?:Partial<Iuser>&JwtPayload
    }
}