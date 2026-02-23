import React from 'react'
import Layout from '../../components/layout/Layout'
import Usermenu from '../../components/layout/Usermenu'
import { useAuth } from '../../Context/Auth'
function Userdashboard() {
  let {auth}=useAuth()
  return (    
    <Layout title={'User Dashboard-Shopper App'}>
    <div className="container-fluid m-3 p-3">
      <div className="row">
        <div className="col-md-3">
         <Usermenu></Usermenu>
        </div>
        <div className="col-md-9">
          <div className="card w-75 p-3">
            <h3>User Name : {auth?.user?.name}</h3>
            <h3>User Email : {auth?.user?.email}</h3>
            <h3>User Phone : {auth?.user?.address}</h3>
          </div>
        </div>
      </div>
    </div>
  </Layout>
  )
}

export default Userdashboard