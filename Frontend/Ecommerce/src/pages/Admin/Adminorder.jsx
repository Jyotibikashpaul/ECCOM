import React, { useState ,useEffect} from 'react'
import Layout from '../../components/layout/Layout'
import Adminmenu from './../../components/layout/Adminmenu';
import axios from 'axios'
import { useAuth } from '../../Context/Auth'
import moment from 'moment'
import { Select } from 'antd';


function Adminorder() {
    let [status, setStatus] = useState(["Not Processing", 'Processing', "Shipped", "Delivered", "Cancel"])
    let [changestatus, setChangestatus] = useState('')
      let [orders, setOrders] = useState([])
      let {Option}=Select
        let { auth } = useAuth()
        let getorders = async () => {
            try {
                let { data } = await axios.get(`http://127.0.0.9:8080/api/v1/auth/allorders`,
                    { headers: { "Authorization": auth?.token } })
                console.log(data);
                setOrders(data)
            } catch (error) {
                console.log(error);
    
            }
        }
        useEffect(() => {
            if (auth?.token)
                getorders()
        }, [auth?.token])
        //status handling
        let handelstatus=async(oid,value)=>{
            try {
                let {data}=axios.put(`http://127.0.0.9:8080/api/v1/auth/orderstatus/${oid}`,{status:value},
                    { headers: { "Authorization": auth?.token } }
                )
                getorders()
            } catch (error) {
                console.log(error);
                
            }
        }
    return (
        <Layout>
            <div className="row">
                <div className="col-md-3">
                    <Adminmenu></Adminmenu>
                </div>
                <div className="col-md-9">
                    <div className="text-center">All Orders</div>
                    {/* {JSON.stringify(orders,null,4)} */}
                    {orders.map((ele, i) => {
                        return (<div className="border shadow">
                            <table className='table'>
                                <thead>
                                    <tr>
                                        <th scope='col'>#</th>
                                        <th scope='col'>Status</th>
                                        <th scope='col'>Buyer</th>
                                        <th scope='col'>Date</th>
                                        <th scope='col'>Payment</th>
                                        <th scope='col'>Quantity</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>{i + 1}</td>
                                        <td>
                                            <Select variant='false' onChange={(value)=>{handelstatus(ele._id,value)}} defaultValue={ele?.status}>
                                              {status.map((sv,i)=>{
                                                return <Option key={i} value={sv}>{sv}</Option>
                                              })}
                                            </Select>
                                        </td>
                                        <td>{ele.buyer?.name}</td>
                                        <td>{moment(ele?.createdAt).fromNow()}</td>
                                        <td>{ele?.payment?.success ? "Success" : "Failed"}</td>
                                        <td>{ele?.products?.length}</td>
                                    </tr>
                                </tbody>
                            </table>
                            <div className="container">
                                {ele?.products?.map((ele) => {
                                    return <div className="row mb-2 p-3 card flex-row">
                                        <div className="col-md-4" >
                                            <img src={`http://127.0.0.9:8080/api/v1/product/productphoto/${ele._id}`}
                                                className="card-img-top" alt={ele.name} style={{ height: "100px", width: '100px' }} />
                                        </div>
                                        <div className="col-md-8">
                                            <p>{ele?.name}</p>
                                            <p>{ele?.description?.substring(0, 30)}</p>
                                            <p>Rs. {ele?.price}</p>

                                        </div>
                                    </div>
                                })}
                            </div>
                        </div>)
                    })}
                </div>
            </div>
        </Layout>
    )
}

export default Adminorder