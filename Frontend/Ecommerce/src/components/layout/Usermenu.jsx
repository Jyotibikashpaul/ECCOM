import React from 'react'
import { NavLink } from 'react-router-dom'
import { ImProfile } from "react-icons/im";
function Usermenu() {
  return (
    <>
    <div className='text-center'>
        <div className="list-group">
            <h4>Dashboard</h4>
            <NavLink to="/dashboard/user/profile" className="list-group-item list-group-item-action"> Profile <ImProfile /></NavLink>
            <NavLink to="/dashboard/user/orders" className="list-group-item list-group-item-action">Orders</NavLink>
        </div>

    </div>
</>
  )
}

export default Usermenu