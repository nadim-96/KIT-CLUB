import React from 'react'
import { createBrowserRouter, Route, RouterProvider, createRoutesFromElements } from 'react-router-dom'
import RouterOutlet from './RouterOutlet.jsx'
import Home from './Pages/Home.jsx'
import About from './Pages/About.jsx'
import Club from './Pages/Club.jsx'
import Country from './Pages/Country.jsx'
import ProductDetails from './Component/ProductDetails.jsx'
import Retro from './Pages/Retro';
import Coming from './Pages/Coming.jsx'
import SearchPage from './Component/SearchPage.jsx';

function AppRouter() {
    const appRouter = createBrowserRouter(
        createRoutesFromElements(
            <Route path='/' element={<RouterOutlet />}>
                <Route index element={<Home />} />
                <Route path='about' element={<About />} />
                <Route path='product/:id' element={<ProductDetails></ProductDetails>} />
                <Route path='club' element={<Club />} />
                <Route path='country' element={<Country />} />  
                <Route path='retro' element={<Retro></Retro>} />
                <Route path='coming' element={<Coming></Coming>} />
                <Route path="/search/:keyword" element={<SearchPage />} />

            </Route>
        )
    );

    return (
        <RouterProvider router={appRouter} />
    );
}

export default AppRouter;
