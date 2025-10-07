

import React from "react";
import {BrowserRouter, Routes,Route} from "react-router-dom"
import Home from "./Pages/Home";
import Skills from "./Pages/Skills";
import Contact from "./Pages/Contact";
import About from "./Pages/About";
import Navbar from "./Component/Navbar";
function App() {
  return (
    <div>
      
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/Skills" element={<Skills/>}/>
      <Route path="/Contact" element={<Contact/>}/>
      
      <Route path="/About" element={<About/>}/>
      
      

    </Routes>
   
   </BrowserRouter>
   </div>
  );
}

export default App;
