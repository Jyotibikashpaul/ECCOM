import { useState,useEffect,createContext,useContext } from "react";
let authContext=createContext()
function Authprovider({children}) {
    let [auth,setAuth]=useState({
        user:null,
        token:""
    })
    useEffect(()=>{
      let data=localStorage.getItem('data')
      if(data){
        let parsedata=JSON.parse(data)
        setAuth({
          ...auth,
          user:parsedata.user,
          token:parsedata.token
        })
        // console.log(auth);
        
      }
    },[])
  return (
    <>
    <authContext.Provider value={{auth,setAuth}}>
        {children}
    </authContext.Provider>
    </>
  )
}
export function useAuth(){
    return useContext(authContext)
}

export default Authprovider