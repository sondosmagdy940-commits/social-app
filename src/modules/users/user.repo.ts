
import { abstractRepository } from "../../lib/DB/abstract.repository";
import { Iuser } from "./interface/user.interface";
import { User, userDoc } from "./user.model";

export class UserRepository extends abstractRepository<Iuser>{
    constructor(){
        super(User)

    }
    async findByEmail(email:string):Promise<userDoc|null>{
        return User.findOne({email:email});
    }
    async verifyUser(email: string) {
        return await User.findOneAndUpdate(
            { email },
            { isVerified: true },
            { new: true }
        );
    }
    
}
export  const userRepository = new UserRepository();
