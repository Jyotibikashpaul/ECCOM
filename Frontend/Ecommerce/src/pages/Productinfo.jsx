import React, { useEffect, useState } from 'react'
import Layout from '../components/layout/Layout'

import axios from 'axios';
import { useParams } from 'react-router-dom';

function Productinfo() {
    let params = useParams()
    let [product, setProduct] = useState({})
    let [similarproduct, setSimilarproduct] = useState([])
    //get single product
    let getproduct = async () => {
        try {
            let { data } = await axios.get(`http://127.0.0.9:8080/api/v1/product/getproduct/${params.slug}`)
            setProduct(data?.products)
            getsimilarproduct(data?.products._id, data?.products?.category._id)//pid and cid which is passed as argument value
        } catch (error) {
            console.log(error);

        }
    }
    useEffect(() => {
        if (params?.slug) {
            getproduct()
        }
    }, [params?.slug])
    //get similar product
    let getsimilarproduct = async (pid, cid) => {
        try {
            let { data } = await axios.get(`http://127.0.0.9:8080/api/v1/product/similarproduct/${pid}/${cid}`)
            setSimilarproduct(data?.products)
        } catch (error) {
            console.log(error);

        }
    }
    return (
        <Layout title={'Product Information'}>
            {/* {JSON.stringify(product,null,4)} */}
            <div className="row container mt-2">
                <div className="col-md-6">
                    <img src={`http://127.0.0.9:8080/api/v1/product/productphoto/${product._id}`}
                        className="card-img-top" alt={product.name} height={'300px'} width={'300px'} />
                </div>
                <div className='col-md-6 '>
                    <h1 className='text-center'>Product Details</h1>
                    <h6>Name : {product.name}</h6>
                    <h6>Description : {product.description}</h6>
                    <h6>Price : {product.price}</h6>
                     <h6>Category : {product?.category?.name}</h6> 
                    <button className="btn btn-secondary ms-1">Add To Cart</button>
                </div>
            </div>
            <div className='row container' >
                <h1 className='text-center'>Similar Product</h1>
                {similarproduct.length<1 && <h6 className='text-center'>No Similar Product Found</h6>}
                {/* {JSON.stringify(similarproduct, null, 4)} */}
                {/* {console.log(similarproduct)
                } */}
                <div className='d-flex flex-wrap'>
                    {similarproduct?.map((ele) => {

                        return <div className="card m-2" style={{ width: '17rem' }} >
                            <img src={`http://127.0.0.9:8080/api/v1/product/productphoto/${ele._id}`} className="card-img-top" height={'200px'} alt={ele.name} />
                            <div className="card-body">
                                <h5 className="card-title">{ele.name}</h5>
                                <p className="card-text">{ele.description.substring(0, 30)}...</p>
                                <p className="card-text">Rs.{ele.price}</p>
                                <button className="btn btn-secondary ms-1">Add To Cart</button>
                            </div>
                        </div>


                    })}
                </div>
            </div>
        </Layout>
    )
}

export default Productinfo