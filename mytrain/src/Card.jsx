import React from 'react'
import "./store.css"
const Card = ({prod}) => {
  return (
    <div className="card">
        <div className="prod_image">
      <img  src={prod.image} alt={prod.name} width={"200px"}/>
      </div>
      <h3>{prod.title}</h3>
      {/* <p>{prod.description}</p> */}
      <div className="rate_prix">
        <h6>{prod.price.toFixed(2)} DT</h6>
        <h6>{prod.rating.rate} / 5</h6>
      </div>
    </div>
  )
}

export default Card
