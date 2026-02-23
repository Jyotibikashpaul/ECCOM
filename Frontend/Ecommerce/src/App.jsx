import { Routes, Route } from 'react-router-dom';
import './App.css'
import Home from './pages/Home';
import Pagenotfound from './pages/Pagenotfound';
import Policy from './pages/Policy';
import Contact from './pages/Contact';
import About from './pages/About';
import Register from './pages/Auth/Register';
import Login from './pages/Auth/Login';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Userdashboard from './pages/user/Userdashboard';
import Userprivate from './components/Routes/Userprivate';
import Forgotpassword from './pages/Auth/Forgotpassword';
import Adminprivate from './components/Routes/Adminprivate';
import Admindashboard from './pages/Admin/Admindashboard';
import Createcategory from './pages/Admin/Createcategory';
import Createproduct from './pages/Admin/Createproduct';
import Users from './pages/Admin/Users';
import Profile from './pages/user/Profile';
import Order from './pages/user/Order';
import Products from './pages/Admin/Products';
import Updateproduct from './pages/Admin/Updateproduct';
import Searchpage from './pages/Searchpage';
import Productinfo from './pages/Productinfo';
import Categories from './pages/Categories';
import Singlecategory from './pages/Singlecategory';
import Cartpage from './pages/Cartpage';
import Adminorder from './pages/Admin/Adminorder';
function App() {

  return (
    <>
      <ToastContainer></ToastContainer>
      <Routes>
        <Route path='/' element={<Home></Home>}></Route>
        <Route path='/about' element={<About></About>}></Route>
        <Route path='/contact' element={<Contact></Contact>}></Route>
        <Route path='/cart' element={<Cartpage></Cartpage>}></Route>
        <Route path='/policy' element={<Policy></Policy>}></Route>
        <Route path='*' element={<Pagenotfound></Pagenotfound>}></Route>
        <Route path='/product/:slug' element={<Productinfo></Productinfo>}></Route>
        <Route path='/categories' element={<Categories></Categories>}></Route>
        <Route path='/category/:slug' element={<Singlecategory></Singlecategory>}></Route>
        <Route path='/search' element={<Searchpage></Searchpage>}></Route>
        <Route path='/dashboard' element={<Userprivate></Userprivate>}>
          <Route path='user' element={<Userdashboard></Userdashboard>}></Route>
          <Route path='user/orders' element={<Order></Order>}></Route>
          <Route path='user/profile' element={<Profile></Profile>}></Route>
        </Route>
        <Route path='/dashboard' element={<Adminprivate></Adminprivate>}>
          <Route path='admin' element={<Admindashboard></Admindashboard>}></Route>
          <Route path='admin/createcategory' element={<Createcategory/>}></Route>
          <Route path='admin/createproduct' element={<Createproduct/>}></Route>
          <Route path='admin/product/:slug' element={<Updateproduct></Updateproduct>}></Route>
          <Route path='admin/products' element={<Products></Products>}></Route>
          <Route path='admin/users' element={<Users></Users>}></Route>
          <Route path='admin/orders' element={<Adminorder></Adminorder>}></Route>
        </Route>
        <Route path='/register' element={<Register></Register>}></Route>
        <Route path='/login' element={<Login></Login>}></Route>
        <Route path='/forgotpassword' element={<Forgotpassword></Forgotpassword>}></Route>
      </Routes>
    </>
  )
}

export default App
