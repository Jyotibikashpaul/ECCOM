//import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from "react-router-dom"
import Authprovider from './Context/Auth.jsx'
import 'antd/dist/reset.css'
import Search from './Context/Search.jsx'
import Cart from './Context/Cart.jsx'
createRoot(document.getElementById('root')).render(
  <Authprovider>
    <Search>
      <Cart>
        <BrowserRouter>
          {/* <StrictMode>  */}
            <App />
          {/* </StrictMode> */}
        </BrowserRouter>
      </Cart>
    </Search>
  </Authprovider>


)
