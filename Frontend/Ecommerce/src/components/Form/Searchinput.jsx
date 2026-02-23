import React, { useState } from 'react'
import { useSearch } from '../../Context/Search'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
function Searchinput() {
    let {search,setSearch} = useSearch()
    let navigate=useNavigate()
    let handelsubmit=async(e)=>{
        e.preventDefault()
        try {
            let {data}=await axios.get(`http://127.0.0.9:8080/api/v1/product/searchproduct/${search.keyword}`)
            setSearch({...search,products:data})
            navigate('/search')
        } catch (error) {
           console.log(error);
            
        }
    }
    return (
        <>
            <form className="d-flex" role="search" onSubmit={handelsubmit}>
                <input className="form-control me-2"
                    type="search"
                    placeholder="Search"
                    aria-label="Search"
                    value={search.keyword}
                    onChange={(e)=>{setSearch({...search,keyword:e.target.value})}}
                />
                <button className="btn btn-outline-success" type="submit">Search</button>
            </form>

        </>
    )
}

export default Searchinput