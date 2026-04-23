import React from 'react'
import './store.css'
import { Link } from 'react-router'
const Navb = () => {
  return (
    <div className='navb'>
      <img src="store_logo.png" alt="" width={"180px"}/>
      <>
      <Link to="/"><button>Home</button></Link>
      <Link to="/contact"><button>Contact</button></Link>
      </>
    </div>
  )
}

export default Navb
