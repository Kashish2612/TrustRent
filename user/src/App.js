import { WishlistProvider } from "./WishlistContext";
// import ProductList from "./components/ProductList";
import Wishlist from "./Page/Wishlist";
import AddToCart from "./AddToCart";
import React from 'react'
import Nav from "./Nav"
import Footer from './footer'
import AboutUs from './Page/AboutUs'
import Home from './Page/Home'
import Contact from './Page/Contact'
import Booking from './Page/Booking'
import Myproduct from './Page/Myproduct'
import Category from './Page/Category'
import Clothes from './Category/Clothes'
import Clothform from './Category/Clothform'
import Cmenwear from './Category/Cmenwear'
import Cwomen from './Category/Cwomen'
import Ckideswear from './Category/Ckideswear'



import Furniture from './Category/Furniture'
import Furniturefrom from './Category/Furniturefrom'
import Flivingroom from './Category/Flivingroom'
import Fstoreg from './Category/Fstoreg'
import Fchair from './Category/Fchair'
import Fdining from './Category/Fdining'
import Ftable from './Category/Ftable'
import Fbedroom from './Category/Fbedroom'
import Fstudy from './Category/Fstudy'


import Vehicales from './Category/Vehicales'
import Vehicalesfrom from './Category/Vehicalesfrom'
import Vcar from './Category/Vcar'
import Vbike from './Category/Vbike'
import Vbicycle from './Category/Vbicycle'
import Vscooter from './Category/Vscooter'
import Vvan from './Category/Vvan'
import Vtruck from './Category/Vtruck'


import Tools from './Category/Tools'
import Toolform from './Category/Toolform'
import Tbeltsander from './Category/Tbeltsander'
import Tbelt from './Category/Tbelt'

import Tautomotive from './Category/Tautomotive'
import Themmers from './Category/Themmers'
import Tplumbing from './Category/Tplumbing'
import Tgardening from './Category/Tgardening'
import Gardeningdetail from './Category/Gardeningdetail'


import Electronic from './Category/Electronic'
import Electrronicform from './Category/Electrronicform'
import Ecamera from './Category/Ecamera'
import Edrone from './Category/Edrone'
import Egamingconsole from './Category/Egamingconsole'
import Elaptop from './Category/Elaptop'
import Ephone from './Category/Ephone'
import Esmarttv from './Category/Esmarttv'

import Registratione from './Page/Registratione'
import Login from './Page/Login'
import ListItem from './Page/ListItem'

import { BrowserRouter as Router, Routes, Route,Link} from "react-router-dom";
import './App.css'
import HelpFaq from './Page/HelpFaq'
import DeliveryInfo from './Page/Deliveryinfo'
import TermsAndConditions from './Page/TermsAndConditions'
import PrivacyPolicy from './Page/PrivacyPolicy'
// import Wishlist from './Page/Wishlist'
import OrderHistory from './Page/OrderHistory'
import Rent from './Page/Rent'
import CheckoutPage from './Page/CheckoutPage';


import MyProfile from './Page/MyProfile'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { CartProvider } from './CartContext';
import { OrderProvider } from './Page/OrderContext';
import { AuthProvider } from './Page/AuthContext';



function App() {
  return (
    <div>
      {/* <CartProvider> */}
       <AuthProvider>
      <WishlistProvider>
         <CartProvider>
          <OrderProvider>
      <Router>
      <Nav/>
         <Routes>
          <Route path="/" element={<Home/>}></Route>
          <Route path="/category" element={<Category/>}></Route>
          <Route path="/clothes" element={<Clothes/>}></Route>
          <Route path="/clothesform" element={<Clothform/>}></Route>
          <Route path='/clothes/cmenwear' element={<Cmenwear/>}></Route>
          <Route path='/clothes/cwomen' element={<Cwomen/>}></Route>
          <Route path='/clothes/ckideswear' element={<Ckideswear/>}></Route>

          <Route path="/furniture" element={<Furniture/>}></Route>
          <Route path='/furniture/flivingroom' element={<Flivingroom/>}></Route>
          <Route path='/furniture/fstoreg' element={<Fstoreg/>}></Route>
          <Route path='/furniture/fchair' element={<Fchair/>}></Route>
          <Route path='/furniture/fdining' element={<Fdining/>}></Route>
          <Route path='/furniture/ftable' element={<Ftable/>}></Route>
          <Route path='/furniture/fbedroom' element={<Fbedroom/>}></Route>
          <Route path='/furniture/fstudy' element={<Fstudy/>}></Route>
          <Route path="/furniturefrom" element={<Furniturefrom/>}></Route>

          <Route path="/vehicales" element={<Vehicales/>}></Route>
          <Route path="/vehicalesfrom" element={<Vehicalesfrom/>}></Route>
          <Route path='/vehicales/vcar' element={<Vcar/>}></Route>
          <Route path='/vehicales/vbike' element={<Vbike/>}></Route>
          <Route path='/vehicales/vbicycle' element={<Vbicycle/>}></Route>
          <Route path='/vehicales/vscooter' element={<Vscooter/>}></Route>
          <Route path='/vehicales/Vvan' element={<Vvan/>}></Route>
           <Route path='/vehicales/vtruck' element={<Vtruck/>}></Route>









          <Route path="/tools" element={<Tools/>}></Route>
          <Route path="/toolform" element={<Toolform/>}></Route>
           <Route path='/tools/tbeltsander' element={<Tbeltsander/>}></Route>
           <Route path='/tools/tbelt/:id' element={<Tbelt/>}></Route>
           <Route path='/tools/tautomotive' element={<Tautomotive/>}></Route>
           <Route path='/tools/themmers' element={<Themmers/>}></Route>
           <Route path='/tools/tplumbing' element={<Tplumbing/>}></Route>
           <Route path='/tools/tgardening' element={<Tgardening/>}></Route>
           <Route path="/tools/Gardeningdetail/:id" element={<Gardeningdetail />} />

    



           


          
         
          <Route path="/electronic" element={<Electronic/>}></Route>
          <Route path="/electrronicform" element={<Electrronicform/>}></Route> 
           <Route path='/electronic/ephone' element={<Ephone/>}></Route>
           <Route path='/electronic/ecamera' element={<Ecamera/>}></Route>
           <Route path='/electronic/esmarttv' element={<Esmarttv/>}></Route>
           <Route path='/electronic/edrone' element={<Edrone/>}></Route>
           <Route path='/electronic/egamingconsole' element={<Egamingconsole/>}></Route>
           <Route path='/electronic/elaptop' element={<Elaptop/>}></Route>
      



          
          <Route path ="/MyProfile"element= {<MyProfile/>}> </Route>
         
          <Route path="/rent" element={< Rent/>}></Route> 
          <Route path ="/aboutUs"element= {<AboutUs/>}> </Route>
        <Route path="/Contact" element={<Contact/>}></Route>
        <Route path="/Booking" element={<Booking/>}></Route>
        <Route path="/myProduct" element={<Myproduct/>}></Route>
        <Route path="/HelpFaq" element={<HelpFaq/>}></Route>
       <Route path='/deliveryInfo' element={<DeliveryInfo/>}></Route>
        <Route path="/termsAndConditions" element={<TermsAndConditions/>}></Route>
        <Route path="/privacyPolicy" element={<PrivacyPolicy/>}></Route>
        <Route path="/wishlist" element={<Wishlist/>}></Route>
        <Route path="/addToCart" element={<AddToCart/>}></Route>
        <Route path="/checkout" element={<CheckoutPage />} />

        

        <Route path="/orderHistory" element={<OrderHistory/>}></Route>


       

        <Route path="/Registratione"element={< Registratione/>}> </Route>
        <Route path="/Login"element={< Login/>}> </Route>
        <Route path="/listitem"element={< ListItem/>}> </Route>


       </Routes>

        </Router>
         
      </OrderProvider>
        </CartProvider>
    
        </WishlistProvider>
        </AuthProvider>
{/* </CartProvider> */}
      <Footer/>
    </div>
  )
}

export default App