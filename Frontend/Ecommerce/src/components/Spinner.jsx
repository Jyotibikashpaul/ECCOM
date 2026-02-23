import {React,useEffect,useState} from 'react'
import { Navigate, useNavigate ,useLocation} from 'react-router-dom'
function Spinner({path='login'}) {
    let [count,setCount]=useState(3)
    let navigate=useNavigate()
    let location=useLocation()
    useEffect(()=>{
        let interval=setInterval(()=>{
            setCount((prev)=> --prev)
        },1000)
        count==0&&navigate(`/${path}`,{
            state:location.pathname
        })
        return ()=>clearInterval(interval)
    },[count,path])
    return (
        <>
            <div className="d-flex flex-column justify-content-center align-items-center" style={{height:"100vh"}}>
                <h1 className="Text-center">redirecting to you in {count} seconds</h1>
                <div className="spinner-border" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>

        </>
    )
}

export default Spinner