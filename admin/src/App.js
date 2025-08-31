import React from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from './Dashboard';
import Navbar from './Navbar';
import Electronic from './PageA/Electronic';
import Clothes from './PageA/Clothes'
import Furniture from './PageA/Furniture'
import Vehicales from './PageA/Vehicales'
import Tools from './PageA/Tools'
import ManageBooking from './PageA/ManageBooking';
import ManageUser from './PageA/ManageUser'
import ManageOrder from './PageA/ManageOrder'
import ManageOwnerList from './PageA/ManageOwnerList'
import Services from './PageA/Services'
import Payment from './PageA/Payment'
import Reporting from './PageA/Reporting'
import Feedback from  './PageA/Feedback'

function App() {
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  const toggleDrawer = () => {
    setDrawerOpen(!drawerOpen);
  };

  return (
    <Router>
      <Navbar drawerOpen={drawerOpen} toggleDrawer={toggleDrawer} />
      <Routes>
        <Route path='/' element={<Dashboard drawerOpen={drawerOpen} />} />
        <Route path='/electronic' element={<Electronic drawerOpen={drawerOpen}/>}></Route>
        <Route path='/clothes' element={<Clothes drawerOpen={drawerOpen}/>}></Route>
      <Route path='/furniture' element={<Furniture drawerOpen={drawerOpen}/>}></Route>
      <Route path='/tools' element={<Tools drawerOpen={drawerOpen}/>}></Route>
     <Route path='/vehicales' element={<Vehicales drawerOpen={drawerOpen}/>}></Route>
     <Route path='/manageBooking' element={<ManageBooking drawerOpen={drawerOpen}/>}></Route>
     <Route path='/manageUser' element={<ManageUser drawerOpen={drawerOpen}/>}></Route>
     <Route path='/manageOrder' element={<ManageOrder drawerOpen={drawerOpen}/>}></Route>
     
     <Route path='/manageOwnerList' element={<ManageOwnerList drawerOpen={drawerOpen}/>}></Route>
     <Route path='/services' element={<Services drawerOpen={drawerOpen}/>}></Route>
     <Route path='/payment' element={<Payment drawerOpen={drawerOpen}/>}></Route>
     <Route path='/reporting' element={<Reporting drawerOpen={drawerOpen}/>}></Route>
     <Route path='/feedback' element={<Feedback drawerOpen={drawerOpen}/>}></Route>



     





      </Routes>
    </Router>
  );
}

export default App;
