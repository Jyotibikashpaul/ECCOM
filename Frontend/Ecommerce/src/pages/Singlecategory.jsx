import axios from 'axios'
import Layout from '../components/layout/Layout'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

function Singlecategory() {
    let [products,setProducts]=useState([])
    let [category,setCategory]=useState([])
    let navigate=useNavigate()
    let params=useParams()
    useEffect(()=>{
        if(params?.slug) singlecategoryproducts()
     },[params?.slug])
    let singlecategoryproducts=async()=>{
        try {
           let {data}= await axios.get(`http://127.0.0.9:8080/api/v1/product/categoryproduct/${params?.slug}`) 
           setProducts(data?.products)
           setCategory(data?.category)
        } catch (error) {
            console.log(error); 
        }
    }
   
  return (
    <Layout>
        <div className="container">
            <h3 className='text-center'>Category - {category?.name}</h3>
            <h5 className='text-center'>{products?.length} found</h5>
            <div className="row">
            <div className='d-flex flex-wrap'>
              {products?.map((ele) => {
                
                return  <div className="card m-2" style={{ width: '17rem' }} >
                    <img src={`http://127.0.0.9:8080/api/v1/product/productphoto/${ele?._id}`} className="card-img-top" height={'200px'} alt={ele.name} />
                    <div className="card-body">
                      <h5 className="card-title">{ele?.name}</h5>
                      <p className="card-text">{ele?.description.substring(0,30)}...</p>
                      <p className="card-text">Rs.{ele?.price}</p>
                      <button className="btn btn-primary ms-1" onClick={()=>{navigate(`/product/${ele?.slug}`)}}>More Details</button>
                      <button className="btn btn-secondary ms-1">Add To Cart</button>
                    </div>
                  </div>
               

              })}
            </div>
            </div>
        </div>
    </Layout>
  )
}

export default Singlecategory