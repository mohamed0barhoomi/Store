import React, { useRef, useState } from 'react'
import { Link } from 'react-router'
import "./store.css"
import { useDispatch } from 'react-redux'
import { search } from './redux/action/Reducer'
const Navb_prod = () => {
  const [showCategories, setShowCategories] = useState(false)

  const categories = [
    'All',
    'Electronics',
    'Jewelery',
    "Men's Clothing",
    "Women's Clothing",
  ]
  const nameref = useRef()
  const dispatch = useDispatch()

  return (
    <div className='navb_prod'>
      <div className="first_btn">
        <img src="store_logo.png" alt="" width={"180px"}/>
        <Link to="/"><button>Home</button></Link>
        <div className="categories_dropdown">
          <button type="button" onClick={() => setShowCategories(!showCategories)}>
            Categories
          </button>
          {showCategories && (
            <ul className="categories_menu">
              {categories.map((item) => (
                <li key={item} onClick={() => setShowCategories(false)}>
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>
        <button>panel</button>
      </div>
      <div className="second_btn">
        <input
          type="text"
          name=""
          id=""
          placeholder='search ?'
          ref={nameref}
          onChange={(e) => dispatch(search(e.target.value))}
        />
        <button>search</button>
      </div>
    </div>
  )
}

export default Navb_prod
