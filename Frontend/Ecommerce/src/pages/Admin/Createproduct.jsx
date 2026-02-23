import { React, useState, useEffect } from 'react'
import Layout from '../../components/layout/Layout'
import Adminmenu from '../../components/layout/Adminmenu'
import axios from 'axios';
import { useAuth } from '../../Context/Auth';
import { toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { Select } from 'antd'
import { useNavigate } from 'react-router-dom';
let { Option } = Select
function Createproduct() {
    let { auth } = useAuth()
    let navigate=useNavigate()
    let [categories, setCategories] = useState([])
    let [name, setName] = useState('')
    let [category, setCategory] = useState('')
    let [description, setDescription] = useState('')
    let [price, setPrice] = useState('')
    let [quantity, setQuantity] = useState('')
    let [shipping, setShipping] = useState('')
    let [photo, setPhoto] = useState('')
    //fetching data
    let getallcategory = async () => {

        try {
            let res = await axios.get('http://127.0.0.9:8080/api/v1/category/getallcategory')
            setCategories(res?.data?.category)
        } catch (error) {
            console.log(error);
            toast.error("Something Went Wrong in getting Category Fields")
        }

    }
    useEffect(() => {
        getallcategory()
    }, [])
    //create product
    let handelcreate = async (e) => {
        e.preventDefault()
        console.log(auth);

        try {
            let productdetails =new FormData()
            productdetails.append('name',name)
            productdetails.append('description',description)
            productdetails.append('price',price)
            productdetails.append('quantity',quantity)
            productdetails.append('photo',photo)
            productdetails.append('category',category)
            let res = await axios.post('http://127.0.0.9:8080/api/v1/product/createproduct',productdetails,
                { headers: { "Authorization": auth?.token } })
                console.log(res);
                
            if (!res?.data?.success) {
                toast.error(res.data.message)
            }else{
                toast.success('Product Created Successfully')
                navigate('/dashboard/admin/products')
             
            }
        } catch (error) {
            console.log(error);
            toast.error("Something Went Wrong in Creating Product Fields")

        }
    }
    return (
        <Layout title={"Dashboard-Createproduct"}>
            <div className="container-fluid m-3 p-3">
                <div className='row'>
                    <div className="col-md-3">
                        <Adminmenu></Adminmenu>
                    </div>
                    <div className="col-md-9">
                        <h1>Create Product</h1>
                        <div className='m-1 w-75'>
                           
                                <Select variant={false} placeholder="Select A Category"
                                    size='large'
                                    showSearch
                                    className='form-select mb-3' onChange={(value) => { setCategory(value) }}>
                                    {categories.map((ele) => {
                                        return <Option key={ele._id} value={ele._id}>
                                            {ele.name}
                                        </Option>
                                    })}
                                </Select>
                                <div className="mb-3">
                                    <label className='btn btn-outline-secondary col-md-12'>
                                        {photo ? photo.name : "Upload Photo"}
                                        {/* file[file{name: "Screenshot (1).png"size: 2177779type: "image/png"}] */}
                                        {/* {console.log(photo)} */}
                                        <input type="file" name='photo' accept='image/*' onChange={(e) => setPhoto(e.target.files[0])} hidden />
                                    </label>

                                </div>
                                <div className='mb-3'>
                                    {photo && (
                                        <div className='text-center'>
                                            <img src={URL.createObjectURL(photo)} alt=" Product-Photo" height={'200px'} className='img img-responsive' />
                                        </div>
                                    )}
                                </div>
                                <div className="mb-3">
                                    <input type="text" value={name}
                                        placeholder='Write a Name'
                                        className='form-control'
                                        onChange={(e) => setName(e.target.value)}
                                    />
                                </div>
                                <div className="mb-3">
                                    <textarea className='w-100' value={description}
                                        placeholder='Write a Description'
                                        onChange={(e) => { setDescription(e.target.value) }}
                                    >
                                    </textarea>
                                </div>
                                <div className="mb-3">
                                    <input type="number" value={price}
                                        placeholder='Write a Price'
                                        className='form-control'
                                        onChange={(e) => setPrice(e.target.value)}
                                    />
                                </div>
                                <div className="mb-3">
                                    <input type="number" value={quantity}
                                        placeholder='Write a Quantity'
                                        className='form-control'
                                        onChange={(e) => setQuantity(e.target.value)}
                                    />
                                </div>
                                <div className="mb-3">
                                    <Select variant={false} placeholder="Select Shipping"
                                        size='large'
                                        showSearch
                                        className='form-select mb-3'
                                        onChange={(value) => { setShipping(value) }}  >
                                        <Option value='0' >Yes</Option>
                                        <Option value='1' >No</Option>
                                    </Select>
                                </div>
                                <div className="mb-3">
                                    <button className='btn btn-primary' onClick={handelcreate} >Create Product</button>
                                </div>
                            
                        </div>
                    </div>
                </div>
            </div>

        </Layout>
    )
}

export default Createproduct