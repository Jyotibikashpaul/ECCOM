import React, { useState } from "react";
import Layout from "../../components/layout/Layout";
import axios from 'axios';
import { toast } from "react-toastify";
import { useNavigate, useLocation } from "react-router-dom"
import '../../Styles/Authstyle.css'
import { useAuth } from "../../Context/Auth";
function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  let { auth, setAuth } = useAuth()
  let navigate = useNavigate()
  let location = useLocation()
  let handelsubmit = async (e) => {
    e.preventDefault()
    try {
      // console.log(name,email,password,phone,address);
      let login = { email, password }
      let res = await axios.post('http://127.0.0.9:8080/api/v1/auth/login', login)
      console.log(res);

      if (res.data.success) {
        toast.success(res.data.message)
        setAuth({
          ...auth,
          user: res.data.user,
          token: res.data.token
        })
        localStorage.setItem("data", JSON.stringify(res.data))
        navigate(location.state || '/')
      } else {
        toast.error(res.data.message)
      }
    } catch (error) {
      console.log(error);
      toast.error("Something Went Wrong")

    }
  }
  return (
    <Layout title={"Login for Shopper App "}>
      <div className="form-container">
        <form onSubmit={handelsubmit}>
          <h4 className="title">LOGIN FORM</h4>

          <div className="mb-3">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="form-control" id="exampleInputPassword1" placeholder="Enter Your Email" />
          </div>
          <div className="mb-3">
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="form-control" id="exampleInputPassword1" placeholder="Enter Your Password" />
          </div>
          <div className="mb-3"> <button type="submit" className="btn btn-primary">Submit</button>
          </div>
          <button type="button" className="btn btn-primary" onClick={() => navigate('/forgotpassword')}>Forgot Password</button>
        </form>

      </div>
    </Layout>
  )
}

export default Login