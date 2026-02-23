
import { React, useState, useEffect } from 'react'
import Layout from '../../components/layout/Layout'
import Adminmenu from '../../components/layout/Adminmenu'
import axios from 'axios';
import { useAuth } from '../../Context/Auth';
import { toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { Select } from 'antd'
import { useNavigate,useParams } from 'react-router-dom';
let { Option } = Select
function Updateproduct() {
    let { auth } = useAuth()
    let navigate=useNavigate()
    let params=useParams()
    let [categories, setCategories] = useState([])
    let [name, setName] = useState('')
    let [category, setCategory] = useState('')
    let [description, setDescription] = useState('')
    let [price, setPrice] = useState('')
    let [quantity, setQuantity] = useState('')
    let [shipping, setShipping] = useState('')
    let [photo, setPhoto] = useState('')
    let [id,setId]=useState('')
    //get singlE product
    let getsingleproduct=async()=>{
       try {
        let res=await axios.get(`http://127.0.0.9:8080/api/v1/product/getproduct/${params.slug}`)
        setName(res.data.products.name)
        setId(res.data.products._id)
        setPrice(res.data.products.price)
        setCategory(res.data.products.category._id)
        setDescription(res.data.products.description)
        setQuantity(res.data.products.quantity)
        setShipping(res.data.products.shipping)
      
        
       } catch (error) {
        console.log(error);
        toast.error("Something Went Wrong in getting Single Product Field")
       }
    }
    useEffect(()=>{
        getsingleproduct()
    },[])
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
    //update product
    let handelupdate = async (e) => {
        e.preventDefault()
        console.log(auth);

        try {
            let productdetails =new FormData()
            productdetails.append('name',name)
            productdetails.append('description',description)
            productdetails.append('price',price)
            productdetails.append('quantity',quantity)
            photo && productdetails.append('photo',photo)
            productdetails.append('category',category)
            let res = await axios.put(`http://127.0.0.9:8080/api/v1/product/updateproduct/${id}`,productdetails,
                { headers: { "Authorization": auth?.token } })
                console.log(id);
                
            if (!res?.data?.success) {
                toast.error(res.data.message)
            }else{
                toast.success('Product Updated Successfully')
                navigate('/dashboard/admin/products')
            }
        } catch (error) {
            console.log(error);
            toast.error("Something Went Wrong in Updating Product Fields")

        }
    }
    let handeldelete=async()=>{
        try {
            let res = await axios.delete(`http://127.0.0.9:8080/api/v1/product/deleteproduct/${id}`,
                { headers: { "Authorization": auth?.token } })
                toast.success('Product Deleted Successfully')
                navigate('/dashboard/admin/products')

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
                <h1>Update Product</h1>
                <div className='m-1 w-75'>
                   
                        <Select variant={false} placeholder="Select A Category"
                            size='large'
                            showSearch
                            className='form-select mb-3' onChange={(value) => { setCategory(value) }} value={category}>
                            {categories.map((ele) => {
                                return <Option key={ele._id} value={ele._id}>
                                    {ele.name}
                                     {  console.log(category)} 
                                </Option>
                            })}
                        </Select>
                        <div className="mb-3">
                            <label className='btn btn-outline-secondary col-md-12'>
                                {photo ? photo.name : "Upload Photo"}
                                {/* files[file{name: "Screenshot (1).png"size: 2177779type: "image/png"}] */}
                                {/* {console.log(photo)} */}
                                <input type="file" name='photo' accept='image/*' onChange={(e) => setPhoto(e.target.files[0])} hidden />
                            </label>

                        </div>
                        <div className='mb-3'>
                            {photo ? (
                                <div className='text-center'>
                                    <img src={URL.createObjectURL(photo)} alt=" Product-Photo" height={'200px'} className='img img-responsive' />
                                </div>
                            ):
                           <div className='text-center'>
                                    <img src={`http://127.0.0.9:8080/api/v1/product/productphoto/${id}`} alt=" Product-Photo" height={'200px'} className='img img-responsive' />
                                </div>
                            }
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
                                onChange={(value) => { setShipping(value) }} value={shipping?"Yes":'No'}  >
                                <Option value='0' >Yes</Option>
                                <Option value='1' >No</Option>
                            </Select>
                        </div>
                        <div className="mb-3">
                            <button className='btn btn-primary' onClick={handelupdate} >Update Product</button>
                        </div>
                        <div className="mb-3">
                            <button className='btn btn-danger' onClick={handeldelete} >Delete Product</button>
                        </div>
                    
                </div>
            </div>
        </div>
    </div>

</Layout>
  )
}

export default Updateproduct