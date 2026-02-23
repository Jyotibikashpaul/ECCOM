import express from 'express';
import { logincontroller, registercontroller, testcontroller,forgotpass, updateprofile, getorder, getallorder, orderstatus } from '../CONTROLLER/authcontroller.js';
import {isadmin, requiesigninauth } from '../MIDDLEWARE/authmiddleware.js';

let authrouter=express.Router()
//routing
//demo
authrouter.get('/',(req,res)=>{
    res.send("authrouter")
})
//register
authrouter.post('/register',registercontroller)
//login
authrouter.post('/login',logincontroller)
//forgot password
authrouter.post('/forgotpassword',forgotpass)
//for admin validation
authrouter.get("/test",requiesigninauth,isadmin,testcontroller)
//protected route auth user
authrouter.get('/userauth',requiesigninauth,(req,res)=>{
    res.status(200).send({ok:true})
})
//protected admin route
authrouter.get('/adminauth',requiesigninauth,isadmin,(req,res)=>{
    res.status(200).send({ok:true})
})
//update user profile
authrouter.put('/profile',requiesigninauth,updateprofile)
//orders
authrouter.get('/orders',requiesigninauth,getorder)
//All Orders
authrouter.get('/allorders',requiesigninauth,isadmin,getallorder)
//order status update
authrouter.put('/orderstatus/:oid',requiesigninauth,isadmin,orderstatus)
export default authrouter