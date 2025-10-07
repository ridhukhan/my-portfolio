import React from 'react'
import Hero from '../Component/Hero'
//import Navbar from '../Component/Navbar'
import Html from '../Component/Html'
import Css from '../Component/Css'
import Javascrept from '../Component/Javascrept'
import Reactjs from '../Component/Reactjs'
import Contact from './Contact'
const Home = () => {
  return (
    <div style={{maxHeight:"auto"}} >
    <div style={{top:"10", height:"90vh", boxShadow:"4px 10px 25px #444666", border:"none"} }>
         <Hero />
    </div>
    <h1 style={{justifyContent:"center",textAlign:"center", color:"black"}}>Skills</h1>
    
    <div style={{margin:"5%",display:"flex", height:"90vh", boxShadow:"4px 10px 25px #444666", border:"none"} }>
<Html />
<Css/>
<Javascrept/><br/>
 


</div>
   <div style={{margin:"5%",top:"0", boxShadow:"4px 10px 25px #444666", border:"none"} }>

 <Reactjs />
 </div>
    <h1 style={{justifyContent:"center",textAlign:"center", color:"black"}}>contact mee</h1>

   <div style={{margin:"2%",top:"0", boxShadow:"4px 10px 25px #444666", border:"none"} }>
<Contact/>

</div>
    </div>
  )
}

export default Home