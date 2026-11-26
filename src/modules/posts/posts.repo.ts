
import { abstractRepository } from "../../lib/DB/abstract.repository";
import { IPost, Post } from "./model.post";

 class postRepoSitory extends abstractRepository<IPost>{
    constructor(){
        super(Post)

    }
}
 export default new postRepoSitory();

