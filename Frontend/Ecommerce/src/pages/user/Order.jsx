import React, { useEffect, useState } from 'react'
import Layout from '../../components/layout/Layout'
import Usermenu from '../../components/layout/Usermenu'
import axios from 'axios'
import { useAuth } from '../../Context/Auth'
import moment from 'moment'
function Order() {
    let [orders, setOrders] = useState([])
    let { auth } = useAuth()
    let getorders = async () => {
        try {
            let { data } = await axios.get(`http://127.0.0.9:8080/api/v1/auth/orders`,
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
    return (

        <Layout title={'Your Order- Shopper App'}>
            <div className="container-flui p-3 m-3">
                <div className='row'>
                    <div className="col-md-3">
                        <Usermenu></Usermenu>
                    </div>
                    <div className="col-md-9">
                        <h1 className='text-center'>All orders</h1>
                        
                        {/* <p>{JSON.stringify(orders,null,4)}</p> */}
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
                                            <td>{ele.status}</td>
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
            </div>
        </Layout>

    )
}

export default Order