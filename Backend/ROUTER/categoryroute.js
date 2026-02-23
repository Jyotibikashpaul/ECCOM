import   express  from 'express';
import { isadmin, requiesigninauth } from '../MIDDLEWARE/authmiddleware.js';
import {  createcategory, deletecategory, getallcategory, getcategory, updatecategory } from '../CONTROLLER/categorycontroller.js';
let categoryrouter=express.Router()
//create category
categoryrouter.post('/createcategory',requiesigninauth,isadmin,createcategory)
//update
categoryrouter.put('/updatecategory/:id',requiesigninauth,isadmin,updatecategory)
//getall
categoryrouter.get('/getallcategory',getallcategory)
//get category
categoryrouter.get("/getcategory/:slug",getcategory)
//delete
categoryrouter.delete('/deletecategory/:id',requiesigninauth,isadmin,deletecategory)


export default categoryrouter