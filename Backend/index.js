import express from "express"
import dotenv from "dotenv"
import morgan from "morgan"
import dbconnect from "./DB/db.js"
import authrouter from "./ROUTER/authroute.js"
import cors from "cors"
import categoryrouter from "./ROUTER/categoryroute.js"
import productrouter from "./ROUTER/productroute.js"
//configure env
dotenv.config()
let app=express()
let port=process.env.PORT || 8080
let hostname="127.0.0.9"
//middlewares
app.use(cors())
app.use(express.json())
app.use('/api/v1/auth',authrouter)
app.use('/api/v1/category',categoryrouter)
app.use('/api/v1/product',productrouter)
app.use(morgan('dev'))
app.get("/",((req,res)=>{
    res.send({msg:"hii"})
}))
app.listen(port,hostname,()=>{
    console.log(`server started at http://${hostname}:${port}`)
    dbconnect()
})