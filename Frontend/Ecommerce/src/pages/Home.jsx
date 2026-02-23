import { useEffect, React, useState } from 'react'
import Layout from '../components/layout/Layout'
import { useAuth } from '../Context/Auth'
import { toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { Checkbox, Radio } from 'antd'
import { prices } from '../components/Prices'
import { useCart } from '../Context/Cart'

function Home() {
  let { cart, setCart } = useCart()
  let [products, setProducts] = useState([])
  let [categories, setCategories] = useState([])
  let [checked, setChecked] = useState([])
  let [radio, setRadio] = useState([])
  let [total, setTotal] = useState(0)
  let [page, setPage] = useState(1)
  let [loading, setLoading] = useState(false)
  let navigate = useNavigate()
  //fetching Category
  let getallcategory = async () => {
    try {
      let res = await axios.get('http://127.0.0.9:8080/api/v1/category/getallcategory')
      if (res?.data?.success)
        setCategories(res?.data?.category)
    } catch (error) {
      console.log(error);
      toast.error("Something Went Wrong in getting Category Fields")
    }
  }
  useEffect(() => {
    getallcategory()
    gettotalcount()
  }, [])
  //get product list per page
  let getproductslist = async () => {
    try {
      setLoading(true)
      let res = await axios.get(`http://127.0.0.9:8080/api/v1/product/productlist/${page}`)
      setLoading(false)
      setProducts(res.data.products)


    } catch (error) {
      console.log(error);
      setLoading(false)
      toast.error("Something Went Wrong in getting Product Field")
    }

  }
  useEffect(() => {
    if (!checked.length || !radio.length)
      getproductslist()
  }, [])
  //load more
  let loadmore = async () => {
    try {
      setLoading(true)
      let res = await axios.get(`http://127.0.0.9:8080/api/v1/product/productlist/${page}`)
      setLoading(false)
      setProducts([...products, ...res.data.products])

    } catch (error) {
      console.log(error);
      setLoading(false)
      toast.error("Something Went Wrong in getting Product Field")
    }

  }
  useEffect(() => {
    if (page === 1) return
    loadmore()
  }, [page])
  // get totalproductcount
  let gettotalcount = async () => {
    let { data } = await axios.get('http://127.0.0.9:8080/api/v1/product/countproduct')
    setTotal(data.total)
  }

  //filter products based on category
  let handelfilter = (value, fid) => {
    let all = [...checked]
    console.log(fid); //67583b33cbf4a238e05f915b id  
    console.log(value); //true
    if (value) {
      all.push(fid)
    } else {
      all = all.filter((aid) => (aid != fid)) //those ids which are not matching they will return to all
      // setChecked(all)
    }
    setChecked(all) //checked contain category ids
  }
  // filter product by category and price
  useEffect(() => {
    if (checked.length || radio.length) {
      filterproduct()
    }
  }, [checked, radio])
  let filterproduct = async () => {
    try {
      let filter = { checked, radio }
      let res = await axios.post('http://127.0.0.9:8080/api/v1/product/filterproduct', filter)
      setProducts(res.data.products)
    } catch (error) {
      console.log(error);
    }
  }
  return (
    <>
      <Layout title={"All Products Best Offers - Shopper App"}>
        <div className="row mt-3">
          {/* //category filter */}
          <div className="col-md-2">
            <h4 className='text-center'>Filter By Category</h4>
            <div className="d-flex flex-wrap flex-column">
              {categories?.map((ele) => {
                return <Checkbox key={ele._id} onChange={(e) => { handelfilter(e.target.checked, ele._id) }}>
                  {ele.name}
                </Checkbox>
              })}
            </div>
            {/* //price filter */}
            <h4 className='text-center mt-4'>Filter By Price</h4>
            <div className="d-flex flex-wrap flex-column">
              <Radio.Group onChange={(e) => setRadio(e.target.value)}>
                {prices.map((p) => {
                  return <Radio value={p.array}>
                    {p.name}
                  </Radio>
                })}
              </Radio.Group>
            </div>
            <div className="d-flex flex-wrap flex-column">
              {/* <button className="btn btn-danger" onClick={(e)=>{window.location.reload()}}>Reset</button> */}
              <button className="btn btn-danger" onClick={(e) => { setChecked([]); setRadio([]); }}>Reset</button>
            </div>
          </div>
          <div className="col-md-9">
            {/* {JSON.stringify(checked,null,4)} group of ids  
             {JSON.stringify(radio, null, 4)}   */}
            <h1 className='text-center'>All Products</h1>
            <div className='d-flex flex-wrap'>
              {products?.map((ele) => {

                return <div className="card m-2" style={{ width: '17rem' }} key={ele._id} >
                  <img src={`http://127.0.0.9:8080/api/v1/product/productphoto/${ele._id}`} className="card-img-top" height={'200px'} alt={ele.name} />
                  <div className="card-body">
                    <h5 className="card-title">{ele.name}</h5>
                    <p className="card-text">{ele.description.substring(0, 30)}...</p>
                    <p className="card-text">Rs.{ele.price}</p>
                    <button className="btn btn-primary ms-1" onClick={() => { navigate(`/product/${ele.slug}`) }}>More Details</button>
                    <button className="btn btn-secondary ms-1"
                      onClick={() => {
                        setCart([...cart, ele]);
                        localStorage.setItem('cart', JSON.stringify([...cart, ele]));
                        toast.success("Added To Cart SuccessFully")
                      }}>
                      Add To Cart
                    </button>
                  </div>
                </div>


              })}
            </div>
            <div className="m-2 p-3">
              {products && products.length < total && (
                <button className='btn btn-warning'
                  onClick={((e) => {
                    e.preventDefault()
                    setPage(page + 1)
                  })}>
                  {loading ? "Loading..." : "Loadmore"}
                </button>
              )}
            </div>
          </div>
        </div>
      </Layout>
    </>

  )
}

export default Home