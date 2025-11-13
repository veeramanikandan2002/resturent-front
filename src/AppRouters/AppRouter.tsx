import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../layout/MainLayout.tsx';
import Home from '../Pages/Home/Home.tsx';
import Menu from '../Pages/Menu/Menu.tsx';
import Cart from '../Pages/Cart/Cart.tsx';
import SingleItem from '../components/SingleItem/SingleItem.tsx';
export const router = createBrowserRouter([{
    path:'/',
    element:<MainLayout/>,
    children:[
        {path:'/',element:<Home/>},
        {path:'menu',element:<Menu/>},
        {path:'menu/:id',element:<SingleItem/>},
        {path:'cart',element:<Cart/>}
    ]

}]) 