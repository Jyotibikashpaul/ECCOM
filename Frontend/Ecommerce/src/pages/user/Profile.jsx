import React, { useEffect, useState } from 'react'
import Usermenu from '../../components/layout/Usermenu'
import Layout from '../../components/layout/Layout'
import { useAuth } from '../../Context/Auth'
import axios from 'axios'
import { toast } from 'react-toastify'
function Profile() {
    let { auth, setAuth } = useAuth()
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [phone, setPhone] = useState('')
    const [address, setAddress] = useState('')
    //get user data
    useEffect(()=>{
        let {name,email,phone,address}=auth?.user
        setName(name)
        setEmail(email)
        setPhone(phone)
        setAddress(address)
    },[])
    //form submition
    let handelsubmit = async (e) => {
        e.preventDefault()
        try {
            // console.log(name,email,password,phone,address);

            //  { name, email, password, Phone, address }
           
            let {data} = await axios.put('http://127.0.0.9:8080/api/v1/auth/profile', { name, email, password, phone, address },
                { headers: { "Authorization": auth?.token } }
            )
            console.log(data);
            if(data?.error){
                toast.error(data?.error)
            }else{
                setAuth({...auth,user:data?.updateduser})
                let ls=localStorage.getItem('data')
                ls=JSON.parse(ls)
                ls.user=data?.updateduser
                localStorage.setItem('data',JSON.stringify(ls))
                toast.success("Profile Updated Successfully")
            }
        } catch (error) {
            console.log(error);
            toast.error("Something Went Wrong")

        }
    }
    return (
        <Layout title={'Your profile-Shopper App'}>
            <div className="container-fluid m-3 p-3">
                <div className='row'>
                    <div className="col-md-3">
                        <Usermenu></Usermenu>
                    </div>
                    <div className="col-md-9">
                        <div className="form-container">
                            <form onSubmit={handelsubmit}>
                                <h4 className="title">User Profile</h4>
                                <div className="mb-3">
                                    <input type="text" value={name} onChange={(e) => setName(e.target.value)}  className="form-control" id="exampleInputEmail1" placeholder="Enter Your Name" />
                                </div>
                                <div className="mb-3">
                                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}  className="form-control" id="exampleInputPassword1" placeholder="Enter Your Email" disabled />
                                </div>
                                <div className="mb-3">
                                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}  className="form-control" id="exampleInputPassword1" placeholder="Enter Your Password" />
                                </div>
                                <div className="mb-3">
                                    <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)}  className="form-control" id="exampleInputPassword1" placeholder="Enter Your phone" />
                                </div>
                                <div className="mb-3">
                                    <input type="text" value={address} onChange={(e) => setAddress(e.target.value)}  className="form-control" id="exampleInputPassword1" placeholder="Enter Your Address" />
                                </div>
                                <button type="submit" className="btn btn-primary">Update</button>
                            </form>

                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    )
}

export default Profile