import React from 'react'
import Layout from '../components/layout/Layout'
import useCategory from '../Hooks/useCategory'
import { Link } from 'react-router-dom'
function Categories() {
    let categories = useCategory()
    return (
        <Layout title={'All categories'}>
            <div className="container">
                <div className="row">
                    {categories?.map((ele) => {
                        return <div className="col-md-6 mt-5 mb-3 gx-3 gy-3" key={ele._id}>

                            <Link to={`/category/${ele.slug}`} className='btn btn-primary'>{ele?.name}</Link>

                        </div>
                    })}
                </div>
            </div>
        </Layout>
    )
}

export default Categories