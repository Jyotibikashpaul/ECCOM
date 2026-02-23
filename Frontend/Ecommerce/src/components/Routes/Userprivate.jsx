import { React, useEffect, useState } from 'react'
import { useAuth } from '../../Context/Auth'
import { Outlet } from 'react-router-dom'
import axios from 'axios'
import Spinner from '../Spinner'
function Userprivate() {
    let [ok, setOk] = useState(false)
    let { auth, setAuth } = useAuth()
    useEffect(() => {

        let authcheck = async () => {
            // let headers={"Authorization":auth?.token}
            let res = await axios.get('http://127.0.0.9:8080/api/v1/auth/userauth',
                {
                    headers: { "Authorization": auth?.token }
                })
            console.log(res);

            if (res.data.ok) {
                setOk(true)
            } else {
                setOk(false)
            }
        }
        if (auth?.token) {
            authcheck()
        }

    }, [auth?.token])
    return ok ? <Outlet></Outlet> : <Spinner></Spinner>
}

export default Userprivate