import mongoose  from 'mongoose';
let categorySchema=new mongoose.Schema({
    name:{type:String,required:true,unique:true},
    slug:{type:String,lowercase:true}
})
 let categorymodel=mongoose.model("Category",categorySchema)
 export default categorymodel
