import React from 'react'
import './Hero.css'
import Heroimg from '../Assets/Hero.png'
import hcjr from '../Assets/hcjr.png'
import { Link } from 'react-router-dom'
const Hero = () => {
  return (
    <div className='Herosection'>

<div className='hero1'>
<h1>
    Hi,I'm Riyad Khan
</h1>
<h2>Frontend Developer</h2>
<Link to='/Skills'><button >Explore Me</button></Link>
</div>
<div style={{marginTop:"21%"}}>
  <img src={hcjr} alt='hcjr' style={{marginLeft:"15%",height:"400px"}}/>
</div>
<div className='hero2'>
<img src={Heroimg } alt='Hero img' style={{height:"695px"}}/>

</div>

    </div>
  )
}

export default Hero