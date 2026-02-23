import { React, useEffect, useState } from 'react'
import Adminmenu from '../../components/layout/Adminmenu'
import axios from 'axios';
import { useAuth } from '../../Context/Auth';
import { toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import Layout from './../../components/layout/Layout';
import { Link } from 'react-router-dom';
function Products() {
    let [products, setProducts] = useState([])
    //get all products
    let getallproducts = async () => {
        try {
            let res = await axios.get('http://127.0.0.9:8080/api/v1/product/getallproduct')
            setProducts(res.data.products)

        } catch (error) {
            console.log(error);
            toast.error("Something Went Wrong in getting Product Field")
        }
    }
    useEffect(() => {
        getallproducts()
    }, [])
    return (
        <>
            <Layout>
                <div className="row">
                    <div className="col-md-3">
                        <Adminmenu></Adminmenu>
                    </div>
                    <div className="col-md-9 ">
                        <h1 className='text-center'>All Products List</h1>
                        <div className='d-flex flex-wrap'>
                            {products.map((ele) => {
                                return <Link key={ele._id} to={`/dashboard/admin/product/${ele.slug}`} className='product-link'>
                                    <div className="card m-2" style={{ width: '18rem' }} >
                                        <img src={`http://127.0.0.9:8080/api/v1/product/productphoto/${ele._id}`} className="card-img-top" height={'200px'} alt={ele.name} />
                                        <div className="card-body">
                                            <h5 className="card-title">{ele.name}</h5>
                                            <p className="card-text">{ele.description}</p>
                                        </div>
                                    </div>
                                </Link>


                            })}
                        </div>

                    </div>
                </div>
            </Layout>
        </>
    )
}

export default Products