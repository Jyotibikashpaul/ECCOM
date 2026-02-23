import { useState,useEffect } from "react";
import axios from "axios";
export default function useCategory(){
    let [categories,setCategories]=useState([])
    let getallcategory=async()=>{
        try {
             let res = await axios.get('http://127.0.0.9:8080/api/v1/category/getallcategory')
             setCategories(res?.data?.category)
        } catch (error) {
            console.log(error);
            
        }
    }
    useEffect(()=>{
        getallcategory()
    },[])
    return categories
}