import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import "./styles/global.css";
import App from './App';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

import Aboutus from './components/about-us/about-us';
import Contactus from './components/about-us/contact-us';
// import UserProvider from './components/context/context';
import { UserContext } from './components/context/context';
 import  Product from './components/products/product';


const user = {

          name: 'ovinafas',
          family : 'aghaei',
          role :  'admin'
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <UserContext.Provider value={user}>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<App />} />
          <Route path='/about' element={<Aboutus />} />
          <Route path='/contact' element={<Contactus />} />
          <Route path='/product' element={<Product />} />
        </Routes>
      </BrowserRouter>
    </UserContext.Provider>
  </React.StrictMode>
);
