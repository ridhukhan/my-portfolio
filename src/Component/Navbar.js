import React from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'
const Navbar = () => {
  return (
    <div className='navbar1'>
       <ul className='navItem'>
        <li ><Link to="/" style={{textDecoration:"none"}}>Home</Link></li>
       <li> <Link to="./Skills" style={{textDecoration:"none"}}>Skills</Link></li>
       <li> <Link to="./Contact"style={{textDecoration:"none"}}>Contact</Link></li>
       <li> <Link to="./About" style={{textDecoration:"none"}}>About</Link>    </li>    
        
       </ul>
    </div>
  )
}

export default Navbar