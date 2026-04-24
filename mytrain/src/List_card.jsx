import React from 'react'
import Card from './Card'
import "./store.css"
import { useSelector } from 'react-redux'
const List_card = () => {
   const  categorique=useSelector((state)=>state.produit.categ)
   const search=useSelector((state)=>state.produit.search)
   const data= useSelector((state)=>state.produit.data);
   const panel=useSelector((state)=>state.produit.panel)
  const items = search ?? (categorique.length ? categorique : data)

  return (
    <div className='list_card'>
        {items.map((elem) => <Card key={elem.id} prod={elem} />)}
      
    </div>
  )
}

export default List_card
