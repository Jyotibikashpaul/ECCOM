import { useState,createContext,useContext } from "react";
let searchContext=createContext()
function Search({children}) {
    let [search,setSearch]=useState({
        keyword:'',
        products:[]
    })
  return (
    <>
    <searchContext.Provider value={{search,setSearch}}>
        {children}
    </searchContext.Provider>
    </>
  )
}
export function useSearch(){
    return useContext(searchContext)
}

export default Search