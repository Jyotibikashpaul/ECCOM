import mongoose  from 'mongoose';
let orderSchema=new mongoose.Schema({
  products:[{
    type:mongoose.ObjectId,
    ref:"products"
  }],
  payment:{},
  buyer:{
    type:mongoose.ObjectId,
    ref:'users'
  },
  status:{
    type:String,
    default:"Not Processing",
    enum:["Not Processing",'Processing',"Shipped","Delivered","Cancel"] // to pass multiple values we use enum
  }
},{timestamps:true})
 let ordermodel=mongoose.model("Order",orderSchema)
 export default ordermodel
