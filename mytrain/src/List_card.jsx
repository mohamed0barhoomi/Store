import React from 'react'
import Card from './Card'
import "./store.css"
import { search } from './redux/action/Reducer'
import { useSelector } from 'react-redux'
const List_card = () => {
   const  categorique=useSelector((state)=>state.fonction)
   console.log(categorique)
   const search=useSelector((state)=>state.fonction.search)
   console.log(search)
   const data= useSelector((state)=>state.fonction.data);
   console.log(data)

  return (
    <div className='list_card'>
        {data.map((elem)=><Card prod={elem}/>)}
      
    </div>
  )
}

export default List_card
