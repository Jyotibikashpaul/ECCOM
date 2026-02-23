import { send } from "process";
import usermodel from "../MODEL/usermodel.js";
import { comparepassword, hashpassword } from "./../HELPERS/authhelper.js";
import JWT from "jsonwebtoken";
import ordermodel from "../MODEL/ordermodel.js";
export let registercontroller = async (req, res) => {
  try {
    let { name, email, phone, password, address, answer } = req.body;
    //vallidation
    if (!name) {
      return res.status(400).send({ message: "Name is required" });
    }
    if (!email) {
      return res.status(400).send({ message: "Email is required" });
    }
    if (!password) {
      return res.status(400).send({ message: "Password is required" });
    }
    if (!phone) {
      return res.status(400).send({ message: "Phone is required" });
    }
    if (!address) {
      return res.status(400).send({ message: "Address is required" });
    }
    if (!answer) {
      return res.status(400).send({ message: "Answwer is required" });
    }
    //check user
    let existinguser = await usermodel.findOne({ email });
    //existing
    if (existinguser) {
      return res.status(200).send({
        success: false,
        message: "Already registered please register with different email",
      });
    }else{
        //register user
    let hashedpassword = await hashpassword(password);
    //save
    let user = new usermodel({
      name,
      email,
      phone,
      address,
      answer,
      password: hashedpassword,
    });
    user.save();
    return res
      .status(201)
      .send({ success: true, message: "User registered successfully", user });
    }
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .send({ success: false, message: "Error in User registration", error });
  }
};
//LOGIN Post
export let logincontroller = async (req, res) => {
  try {
    let { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(404)
        .send({ success: false, message: "Invalid Password or Email" });
    } else {
      let user = await usermodel.findOne({ email });
      if (user) {
        let ismatched = await comparepassword(password, user.password);
        if (ismatched) {
          //token
          let token = JWT.sign({ _id: user._id }, process.env.JWT_SECRET, {
            expiresIn: "7d",
          });
          res.status(200).send({
            success: true,
            message: "Login Sucessfully",
            user: {
              name: user.name,
              email: user.email,
              phone: user.phone,
              address: user.address,
              role: user.role,
            },
            token,
          });
        } else {
          return res
            .status(200)
            .send({ success: false, message: "Invalid Password" });
        }
      } else {
        return res
          .status(400)
          .send({ success: false, message: "User not Registered" });
      }
    }
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .send({ success: false, message: "Error in User Login", error });
  }
};
//forgot password
export let forgotpass = async (req, res) => {
  try {
    let { email, answer, newpassword } = req.body;
    //validation
    if (!email) {
      res.status(400).send({ message: "Email is required" });
    } else if (!answer) {
      res.status(400).send({ message: "Answer is required" });
    } else if (!newpassword) {
      res.status(400).send({ message: "New Password is required" });
    }
    //check
    const user = await usermodel.findOne({ email, answer });
    //validation
    if (!user) {
      return res.status(404).send({
        success: false,
        message: "Wrong Email Or Password Or Answer",
      });
    } else {
      let hashed = await hashpassword(newpassword);
      await usermodel.findByIdAndUpdate(user._id, { password: hashed });
      res.status(200).send({
        success: true,
        message: "Password Reset Successfully",
      });
    }
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Something went wrong",
      error,
    });
  }
};
export let testcontroller = async (req, res) => {
  res.send({ msg: "hii Protected admin route" });
};
//update profile
export let updateprofile=async(req,res)=>{
  try {
    let {name,email,phone,address,password}=req.body
    console.log(req.data._id);
    let user=await usermodel.findById(req.data._id)
    
    //password validation
    if(password && password.length<6){
      return res.json({error:"Password Is Required And Should Six Character Long"})
    }
    let hashedpassword=password?await hashpassword(password):undefined
    let updateduser=await usermodel.findByIdAndUpdate(req?.data?._id,{
      name:name || user.name,
      password:hashedpassword||user.password,
      phone:phone || user.phone,
      address:address ||user.address

    },{new:true})
     res.status(201).send({
      success:true,
      message:"Profile updated Successfully",
      updateduser
    })

  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error While Updating Profile",
      error,
    });
    
  }
}
//orders
export let getorder=async(req,res)=>{
  try {
    let orders=await ordermodel.find({buyer:req?.data?._id}).populate('products','-photo').populate('buyer',"name")
    res.json(orders)
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success:false,
      message:'Error while geting orders',
      error
    })
    
  }
}
//allorders
export let getallorder=async(req,res)=>{
  try {
    let orders=await ordermodel.find().populate('products','-photo').populate('buyer',"name").sort({createdAt:-1})
    res.json(orders)
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success:false,
      message:'Error while geting all orders',
      error
    })
    
  }
}
//orderstatus
export let orderstatus=async(req,res)=>{
  try {
    let {oid}=req.params
    let {status}=req.body
    let orders=await ordermodel.findByIdAndUpdate(oid,{$set:{status}})
    res.json(orders)
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      status:false,
      message:"Error in Orderstatus Controller",
      error
    })
    
  }
}
