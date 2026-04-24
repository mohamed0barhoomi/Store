import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Card from './Card'
import { start_panel } from './redux/action/Reducer'
import "./store.css"

const Panel = () => {
  const dispatch = useDispatch()
  const searchResults = useSelector((state) => state.produit.search)
  const categ = useSelector((state) => state.produit.categ)
  const panel = useSelector((state) => state.produit.panel)
  const items = searchResults ?? (categ.length ? categ : panel)

  useEffect(() => {
    dispatch(start_panel())
  }, [dispatch])

  return (
    <div className='list_card'>
      {items.map((elem) => <Card key={elem.id} prod={elem} />)}
    </div>
  )
}

export default Panel
