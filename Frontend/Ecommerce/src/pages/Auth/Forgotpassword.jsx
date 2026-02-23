import { React, useState } from 'react'
import Layout from '../../components/layout/Layout'
import axios from 'axios';
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom"
import '../../Styles/Authstyle.css'
function Forgotpassword() {
    const [email, setEmail] = useState('')
    const [newpassword, setNewpassword] = useState('')
    const [answer, setAnswer] = useState('')
    let navigate = useNavigate()
    let handelsubmit = async (e) => {
        e.preventDefault()
        try {
            // console.log(name,email,password,phone,address);
            let reset = { email,answer,newpassword }
            let res = await axios.post('http://127.0.0.9:8080/api/v1/auth/forgotpassword', reset)
            console.log(res);

            if (res.data.success) {
                toast.success(res.data.message)
                navigate( '/login')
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
            <Layout title={"Forgot password -Shopper App"}>
                <h1>Forgot Password</h1>
                <div className="form-container">
                    <form onSubmit={handelsubmit}>
                        <h4 className="title">Reset Password</h4>

                        <div className="mb-3">
                            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="form-control" id="exampleInputPassword1" placeholder="Enter Your Email" />
                        </div>
                        <div className="mb-3">
                            <input type="text" value={answer} onChange={(e) => setAnswer(e.target.value)} required className="form-control" id="exampleInputPassword1" placeholder="Who Is Your Favourite Cricketer" />
                        </div>
                        <div className="mb-3">
                            <input type="password" value={newpassword} onChange={(e) => setNewpassword(e.target.value)} required className="form-control" id="exampleInputPassword1" placeholder="Enter Your Password" />
                        </div>
                        <button type="submit" className="btn btn-primary">Reset</button>
                    </form>

                </div>
            </Layout>
        </>
    )
}

export default Forgotpassword