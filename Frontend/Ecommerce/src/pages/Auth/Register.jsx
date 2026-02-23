import React, { useState } from "react";
import Layout from "../../components/layout/Layout"
import '../../Styles/Authstyle.css';
import axios from 'axios';
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom"
function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [answer, setAnswer] = useState('')
  let navigate = useNavigate()
  let handelsubmit = async (e) => {
    e.preventDefault()
    try {
      // console.log(name,email,password,phone,address);

      //  { name, email, password, Phone, address }
      let url = 'http://127.0.0.9:8080'
      let res = await axios.post('http://127.0.0.9:8080/api/v1/auth/register', { name, email, password, phone, address ,answer})
      console.log(res);

      if (res.data.success) {
        toast.success(res.data.message)
        navigate('/login')
      } else {
        toast.error(res.data.message)
      }
    } catch (error) {
      console.log(error);
      toast.error("Something Went Wrong")

    }
  }
  return (
    <>
      <Layout title={"Regsitration for Shopper App "}>
        <div className="form-container">
          <form onSubmit={handelsubmit}>
          <h4 className="title">REGISTER FORM</h4>
            <div className="mb-3">
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} required className="form-control" id="exampleInputEmail1" placeholder="Enter Your Name" />
            </div>
            <div className="mb-3">
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="form-control" id="exampleInputPassword1" placeholder="Enter Your Email" />
            </div>
            <div className="mb-3">
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="form-control" id="exampleInputPassword1" placeholder="Enter Your Password" />
            </div>
            <div className="mb-3">
              <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} required className="form-control" id="exampleInputPassword1" placeholder="Enter Your phone" />
            </div>
            <div className="mb-3">
              <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} required className="form-control" id="exampleInputPassword1" placeholder="Enter Your Address" />
            </div>
            <div className="mb-3">
              <input type="text" value={answer} onChange={(e) => setAnswer(e.target.value)} required className="form-control" id="exampleInputPassword1" placeholder="Who Is Your Favourite Cricketer?" />
            </div>
            <button type="submit" className="btn btn-primary">Submit</button>
          </form>

        </div>
      </Layout>
    </>
  );
}

export default Register;
