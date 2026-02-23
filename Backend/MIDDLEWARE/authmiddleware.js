import JWT from "jsonwebtoken"
import usermodel from "../MODEL/usermodel.js";
//protected routes token base
export let requiesigninauth=async(req,res,next)=>{
   try {
      let token=req.headers.authorization
      console.log(token);
      
    let verifytoken=JWT.verify(token,process.env.JWT_SECRET)
    console.log(verifytoken);//{ _id: '674c929c8dcab55809857da3', iat: 1733071731, exp: 1733676531 }
    req.data=verifytoken
    next()
   } catch (error) {
    console.log(error);
    
   }
}
//admin middleware
export let isadmin=async(req,res,next)=>{
   try {
     // console.log(req.data);//{ _id: '674c929c8dcab55809857da3', iat: 1733071731, exp: 1733676531 }
     let user=await usermodel.findById(req.data._id)
     if(user.role!==1){
      return res.status(401).send({
         success:false,
         message:"Unauthorised Access"
      })
     }else{
      next()
     }
      
   } catch (error) {
      console.log(error);
      return res.status(401).send({
         success:false,
         error,
         message:"Error in Admin middleware"
      })
      
   }
}