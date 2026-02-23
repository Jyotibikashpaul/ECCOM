import React, { useEffect } from 'react'
import { useState,createContext,useContext } from "react";
let cartContext=createContext()
function Cart({children}) {
     let [cart,setCart]=useState([])
     useEffect(()=>{
      let data=localStorage.getItem('cart')
      if(data){
        setCart(JSON.parse(data))
      }
     },[])
  return (
    <>
    <cartContext.Provider value={{cart,setCart}}>
        {children}
    </cartContext.Provider>
    </>
  )
}
export function useCart(){
    return useContext(cartContext)
}


export default Cart