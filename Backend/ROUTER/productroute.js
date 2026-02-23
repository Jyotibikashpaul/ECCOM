import express from 'express'
import { isadmin, requiesigninauth } from '../MIDDLEWARE/authmiddleware.js'
import { braintreepayment, braintreetoken, categoryproduct, countproduct, createproduct, deleteproduct, filterproduct, getallproduct, getproduct, productlist, productphoto, searchproduct, similarproduct, updateproduct } from '../CONTROLLER/productcontroller.js'
import formidable from "express-formidable"
let productrouter=express.Router()
//routes
productrouter.post('/createproduct',requiesigninauth,isadmin,formidable(),createproduct)
productrouter.put('/updateproduct/:pid',requiesigninauth,isadmin,formidable(),updateproduct)
productrouter.get('/getallproduct',getallproduct)
productrouter.get('/getproduct/:slug',getproduct)
//one product photo
productrouter.get('/productphoto/:pid',productphoto)
productrouter.delete('/deleteproduct/:pid',requiesigninauth,isadmin,deleteproduct)
//filter product
productrouter.post('/filterproduct',filterproduct)
//product count
productrouter.get('/countproduct',countproduct)
//product per page
productrouter.get('/productlist/:page',productlist)
//search product
productrouter.get('/searchproduct/:keyword',searchproduct)
//SIMILAR product
productrouter.get('/similarproduct/:pid/:cid',similarproduct)
//category wise product
productrouter.get('/categoryproduct/:slug',categoryproduct)
//payment routes
//token
productrouter.get('/braintree/token',braintreetoken)
//payments
productrouter.post('/braintree/payment',requiesigninauth,braintreepayment)

export default productrouter