import mongoose from "mongoose";
import fs from "fs"
let productschema=new mongoose.Schema({
    name:{type:String,required:true},
    slug:{type:String,lowercase:true},
    description:{type:String,required:true},
    price:{type:Number,required:true},
    category:{type:mongoose.ObjectId,ref:'Category',required:true},
    quantity:{type:Number,required:true},
    photo:{data:Buffer,contenttype:String},//data default proprty of mongoose contains image data
    shipping:{type:Boolean}
},{timestamps:true})
let productmodel=mongoose.model('products',productschema)
export default productmodel