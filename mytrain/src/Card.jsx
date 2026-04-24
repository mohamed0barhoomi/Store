import React from 'react'
import "./store.css"
import { useDispatch } from 'react-redux'
import { add } from './redux/action/Reducer'
const Card = ({prod}) => {
  const dispatch=useDispatch()

  return (
    <div className="card">
      <div className="prod_image">
      <img  src={prod.image} alt={prod.name} width={"200px"}/>
      </div>
      <h3>{prod.title}</h3>
      {/* <p>{prod.description}</p> */}
      <div className="rate_prix">
        <h6>{prod.price.toFixed(2)} DT</h6>
        <button onClick={()=>{dispatch(add(prod))}}>add</button>
        <h6>{prod.rating.rate} / 5 <img src="etoile.png" alt="" width={"20px"} margin={"0px"}/></h6>
      </div>
      
    </div>
  )
}

export default Card
