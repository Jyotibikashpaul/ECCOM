import React from 'react'
import Layout from '../components/layout/Layout';
import { useSearch } from '../Context/Search';
import { Link, useNavigate } from 'react-router-dom';

function Searchpage() {
    let {search,setSearch}=useSearch()
    let navigate=useNavigate()
  return (
    <Layout title={'Search results'}>
        <div className="container">
            <div className="text-center">
                <h1>Search Results</h1>
                <h6>{search?.products?.length<1?"No Products Found":`Found ${search?.products?.length} Products`}</h6>
                <div className='d-flex flex-wrap mt-4'>
              {search?.products?.map((ele) => {
                 
                 return <div className="card m-2" style={{ width: '17rem' }} key={ele._i} >
                    <img src={`http://127.0.0.9:8080/api/v1/product/productphoto/${ele._id}`} className="card-img-top" height={'200px'} alt={ele.name} />
                    <div className="card-body">
                      <h5 className="card-title">{ele.name}</h5>
                      <p className="card-text">{ele.description.substring(0,30)}...</p>
                      <p className="card-text">Rs.{ele.price}</p>
                      <button className="btn btn-primary ms-1"  onClick={()=>{navigate(`/product/${ele?.slug}`)}}>More Details</button>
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

export default Searchpage