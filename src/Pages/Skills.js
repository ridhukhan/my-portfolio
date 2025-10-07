import React from 'react'
import Html from '../Component/Html'
import Css from '../Component/Css'
import Javascrept from '../Component/Javascrept'
import Reactjs from '../Component/Reactjs'

const Skills = () => {
  return (
    <div>
    <div style={{display:"flex", gap:"40px"}}>
      <Html/>
      <Css/>
      <Javascrept/>
      
     
    </div>
    <div style={{marginLeft:"50px"}}>
 <Reactjs/>
    </div>
</div>
  )
}

export default Skills