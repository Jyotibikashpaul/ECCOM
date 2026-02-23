import { React, useState, useEffect } from 'react'
import Adminmenu from '../../components/layout/Adminmenu'
import { toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import Layout from '../../components/layout/Layout'
import axios from 'axios';
import Categoryform from '../../components/Form/Categoryform';
import {Modal} from 'antd'
import { useAuth } from '../../Context/Auth';
function Createcategory() {
    let {auth}=useAuth()
    let [categories, setCategories] = useState([])
    let[name,setName]=useState('')
    let [modal,setModal]=useState(false)
    let [selected,setSelected]=useState(null)
    let [updatedname,setUpdatedname]=useState('')
    
    
    //creating data
    let handelsubmit=async (e)=>{
        e.preventDefault()
        try {
           let res= await axios.post('http://127.0.0.9:8080/api/v1/category/createcategory',{name}, {
            headers: { "Authorization": auth?.token }
        })
           console.log(res);
           
           if(res?.data?.success){
            toast.success(`${res.data.category.name} is created`)
            setName('')
            getallcategory()
           }else{
            toast.error(res.data.message)
           }
        } catch (error) {
            console.log(error);
            toast.error("something went wrong in Creating Fields")
            
        }
    }
    //fetching data
    let getallcategory = async () => {
        try {
            let res = await axios.get('http://127.0.0.9:8080/api/v1/category/getallcategory')
            if(res?.data?.success)
            setCategories(res?.data?.category)
        } catch (error) {
            console.log(error);
            toast.error("Something Went Wrong in getting Category Fields")
        }

    }
    useEffect(() => {
        getallcategory()
    }, [])
  //update
  let handelupdate=async(e)=>{
    e.preventDefault()
    try {
        let res = await axios.put(`http://127.0.0.9:8080/api/v1/category/updatecategory/${selected._id}`,{name:updatedname},{ headers: { "Authorization": auth?.token }})
        if(res?.data?.success){
            toast.success(`${updatedname} is updated`)
              getallcategory()
            setUpdatedname('')
            setModal(false)
            setSelected(null)
           }else{
            toast.error(res.data.message)
           }
    } catch (error) {
        console.log(error);
        toast.error("something went wrong in Update Field")
    }
  }
  let handeldelete=async(did)=>{
    try {
        let res = await axios.delete(`http://127.0.0.9:8080/api/v1/category/deletecategory/${did}`,{ headers: { "Authorization": auth?.token }})
        if(res?.data?.success){
            toast.success(res.data.message)
              getallcategory()
        }
    } catch (error) {
        console.log(error);
        toast.error("something went wrong in Update Field")
    }
  }
    return (
        <Layout title={"Dashboard-Createcategory"}>
            <div className="container-fluid m-3 p-3">
                <div className='row'>
                    <div className="col-md-3">
                        <Adminmenu></Adminmenu>
                    </div>
                    <div className="col-md-9">
                        <h1>Manage Category</h1>
                        <div className='p-3 w-50'>
                            <Categoryform handelsubmit={handelsubmit} value={name} setValue={setName}></Categoryform>
                        </div>
                        <div className='w-75'>
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th scope="col">Name</th>
                                        <th scope="col">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    
                                        {categories?.map((ele) => {
                                            return <>
                                                <tr>
                                                    <td key={ele?._id}>{ele?.name}</td>
                                                    <td>
                                                        <button className='btn btn-primary ms-2' onClick={()=>{setModal(true);setUpdatedname(ele.name);setSelected(ele)}}>Edit</button>
                                                        <button className='btn btn-danger ms-2' onClick={()=>{handeldelete(ele._id)}}>Delete</button>
                                                    </td>
                                                </tr>
                                            </>
                                        })}
                                    
                                </tbody>
                            </table>
                        </div>
                        <Modal onCancel={()=> setModal(false) } footer={null} open={modal}>
                            <Categoryform value={updatedname} setValue={setUpdatedname} handelsubmit={handelupdate}></Categoryform>
                        </Modal>
                    </div>
                </div>
            </div>
        </Layout>
    )
}

export default Createcategory