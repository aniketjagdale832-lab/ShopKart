import {createBrowserRouter} from 'react-router-dom';
import App from "./App";
import Home from './pages/Home';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Product from './pages/Product';
import AboutUs from './pages/AboutUs';
import Contact from './pages/Contact';
import Deals from './pages/Deals';
import Register from './pages/Register';


const router = createBrowserRouter([
    {
        path:"/",
        element:<App />,
        children:[
            {
                path:"/",
                element:<Home />
            },
            {
                path:"/cart",
                element:<Cart />
            },
            {
                path:"/login",
                element:<Login/>
            },
            {
                path:"/product",
                element:<Product />
            },
            {
                path:"/deals",
                element:<Deals />

            },
            {
                path:"/aboutus",
                element:<AboutUs />
            },
            {
                path:"/contact",
                element:<Contact />
            },
            {
                path:"/register",
                element:<Register/>
            }
        ]
           
        
    }
]) 

export default router;

