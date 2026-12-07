import mongoose from "mongoose"
import { connect } from "mongoose"

async function connectMongoDb(url){
    return mongoose.connect(url).then( ()=>{
    }
    )
}

export {connectMongoDb}