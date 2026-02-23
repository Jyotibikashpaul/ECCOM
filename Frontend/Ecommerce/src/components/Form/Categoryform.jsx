import React from 'react'

function Categoryform({handelsubmit,value,setValue}) {
    return (
        <>
            <form onSubmit={handelsubmit}>
                <div className="mb-3">
                    <input type="text" className="form-control" placeholder='Enter new Category' value={value} onChange={(e)=>setValue(e.target.value)} />
                </div>
                <button type="submit" className="btn btn-primary">Submit</button>
            </form>

        </>
    )
}

export default Categoryform