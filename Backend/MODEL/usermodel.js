import mongoose from "mongoose";
let userschema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type:{}, required: true }, //object contains more formatting
    answer:{type:String,required:true},
    role: { type: Number, default: 0 },
  },
  { timestamps: true }
);
const usermodel = mongoose.model("users", userschema);
export default usermodel;
