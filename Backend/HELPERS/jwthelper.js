import jwt from 'jsonwebtoken'
let secretkey=process.env.JWT_SECRET
 export let createtoken=(data)=>{
    try {
       return jwt.sign(data,secretkey) 
    } catch (error) {
        throw new Error("error in JWT Converting");
        
    }
}