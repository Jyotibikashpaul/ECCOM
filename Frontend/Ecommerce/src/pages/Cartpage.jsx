import React, { useEffect, useState } from 'react'
import Layout from '../components/layout/Layout'
import { useCart } from '../Context/Cart'
import { useAuth } from '../Context/Auth'
import { useNavigate } from 'react-router-dom'
import DropIn from "braintree-web-drop-in-react";
import axios from 'axios'
import { toast } from 'react-toastify'


function Cartpage() {
    let { cart, setCart } = useCart()
    let { auth, setAuth } = useAuth()
    let navigate = useNavigate()
    let [clienttoken, setClienttoken] = useState('')
    let [instance, setInstance] = useState('') //instance coming from braintree
    let [loading, setLoading] = useState(false)
    //total price
    let totalprice = () => {
        let total = 0
        cart?.map((ele) => {
            return total += ele?.price
        })
        return total.toLocaleString('en-IN', {
            style: 'currency',
            currency: 'INR'
        })
    }
    //remove item
    let removecartitem = (rid) => {
        try {
            // let mycart = cart.filter((ele) => {
            //     return ele._id !== rid
            // })
            let mycart = [...cart]
            let index = mycart.findIndex((ele) => ele._id === rid)
            mycart.splice(index, 1)
            setCart(mycart)
            localStorage.setItem('cart', JSON.stringify(mycart))

        } catch (error) {
            console.log(error);

        }
    }
    //get payment gateway
    let getclienttoken = async () => {
        try {
            let { data } = await axios.get(`http://127.0.0.9:8080/api/v1/product/braintree/token`)
            console.log(data);//{clientToken: 'eyJ2ZXJzaW9uIjoyLCJhdXRob3JpemF0aW9uRmluZ2VycHJpbn…0SWQiOiJkZXlhIiwiY3VycmVuY3lJc29Db2RlIjoiVVNEIn19', success: true}
            setClienttoken(data?.clientToken)
        } catch (error) {
            console.log(error);

        }
    }
    useEffect(() => {
        getclienttoken()
    }, [auth?.token])
    //handel payments
    let handelpayment = async () => {
        try {
            setLoading(true)
            let { nonce } = await instance.requestPaymentMethod();
            let { data } = await axios.post(`http://127.0.0.9:8080/api/v1/product/braintree/payment`, { cart, nonce },
                { headers: { "Authorization": auth?.token } }
            )
            setLoading(false)
            localStorage.removeItem('cart')
            setCart([])
            if(auth.user.role==0){
                navigate('/dashboard/user/orders')
            }else if(auth.user.role==1){
                navigate('/dashboard/admin/orders')
            }
           
            toast.success("Payment Completed Succsessfully")
        } catch (error) {
            console.log(error);
            setLoading(false)
        }
    }
    return (
        <Layout>
            <div className="container">
                <div className="row">
                    <div className="col-md-12">
                        <h1 className='text-center bg-light p-2 mb-1'>
                            {`Hello ${auth?.token && auth?.user?.name}`}
                        </h1>
                        <h4 className='text-center'>
                            {cart?.length > 0
                                ? `you have ${cart.length} items in your cart
                             ${auth?.token ? "" : "Please Login To Checkout"}
                             `: "Your Cart Is Empty"}
                        </h4>
                    </div>
                </div>
                <div className="row">
                    <div className="col-md-8">
                        {cart?.map((ele) => {
                            return <div className="row mb-2 p-3 card flex-row">
                                <div className="col-md-4" >
                                    <img src={`http://127.0.0.9:8080/api/v1/product/productphoto/${ele._id}`}
                                        className="card-img-top" alt={ele.name} style={{ height: "100px", width: '100px' }} />
                                </div>
                                <div className="col-md-8">
                                    <p>{ele?.name}</p>
                                    <p>{ele?.description?.substring(0, 30)}</p>
                                    <p>Rs. {ele?.price}</p>
                                    <button className='btn btn-danger' onClick={() => { removecartitem(ele._id) }}>Remove</button>
                                </div>
                            </div>
                        })}
                    </div>
                    <div className="col-md-4 text-center">
                        <h2>Cart Summary</h2>
                        <p>Total | Checkout | Payment</p>

                        <hr />
                        <h4>Total : {totalprice()}</h4>
                        {auth?.user?.address ?
                            (<>
                                <div className='mb-3'>
                                    <h4>Current Address</h4>
                                    <h5>{auth?.user?.address}</h5>
                                    <button className='btn btn-outline-warning' onClick={() => { navigate('/dashboard/user/profile') }}>
                                        Update Address
                                    </button>
                                </div>
                            </>)
                            : (<>
                                <div className='mb-3'>
                                    {auth?.token ? (
                                        <button className='btn btn-outline-warning' onClick={() => { navigate('/dashboard/user/profile') }}>Update Address</button>
                                    ) :
                                        <button className='btn btn-outline-warning' onClick={() => { navigate('/login', { state: '/cart' }) }}>Please Login To Checkout</button>}
                                </div>
                            </>)}
                        <div className="mt-2">
                            {!clienttoken || !cart.length ? ('') :
                                (
                                    <>
                                        <DropIn options={{
                                            authorization: clienttoken,
                                            paypal: {
                                                flow: "vault"
                                            }
                                        }}
                                            onInstance={(instance) => setInstance(instance)}
                                        />

                                        <button className='btn btn-primary '
                                            onClick={handelpayment}
                                            disabled={loading || !instance || !auth?.user?.address}>
                                            {loading ? "Processing..." : "Make Payment"}
                                        </button>
                                    </>)}

                        </div>
                    </div>
                </div>
            </div>

        </Layout>
    )
}

export default Cartpage