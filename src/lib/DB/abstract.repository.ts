import { Model, QueryFilter, QueryOptions ,HydratedDocument, DeleteResult} from "mongoose";
import { Iuser } from "../../modules/users/interface/user.interface";

export class abstractRepository<T>{
    protected constructor(private readonly model:Model<T>){

    }
    async create(data :T):Promise<HydratedDocument<T>>{
        return this.model.create(data)
    }
    async update(filter:QueryFilter<T>,newData:Partial<T>,options?:QueryOptions<T>):Promise<HydratedDocument<T>|null>{
        return this.model.findOneAndUpdate(filter,newData,options)
    }
    async delete(filter:QueryFilter<T>):Promise<DeleteResult>{
        return this.model.deleteOne(filter)
        
    }
    async getOne(filter:QueryFilter<T>):Promise<HydratedDocument<T>|null>{
        return this.model.findOne(filter)
    }

}