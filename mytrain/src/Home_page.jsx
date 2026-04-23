import React from 'react'
import "./store.css"
import { Link } from 'react-router'
import { useDispatch } from 'react-redux'
import { start } from './redux/action/Reducer'
const Home_page = ({data}) => {
  const dispatch=useDispatch()
  return (
    <div className='home'>
     <Link to="/produit"> <button onClick={()=>{dispatch(start(data))}}>shop now</button></Link>
    </div>
  )
}

export default Home_page
