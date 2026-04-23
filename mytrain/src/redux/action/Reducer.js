import { createSlice } from "@reduxjs/toolkit"
import axios from "axios"
import { useEffect, useState } from "react"


// const [data,setData]=useState([])
// useEffect(()=>{
//     axios.get("https://fakestoreapi.com/products").then((elem)=>{setData(elem.data)}).then((elem)=>{console.error(elem)})
//   },[])



export const fonction = createSlice({
    name: "produit",
    initialState: { data: [], search: null, panel: [], categ: [] },
    reducers: {
        add: (state, action) => {
            state.panel.push(action.payload)
        },
        categorique: (state, action) => {
            const categ = action.payload
            if (categ === "All") {
                state.categorique = state.data
                return
            } else if (categ == "Electronics") {
                state.categorique = state.data.filter((elem) => elem.category === "electronics")
            } else if (categ == "Jewelery") {
                state.categorique = state.data.filter((elem) => elem.category === "jewelery")
            } else if (categ == "Men's Clothing") {
                state.categorique = state.data.filter((elem) => elem.category === "men's clothing")
            } else if (categ == "Women's Clothing") {
                state.categorique = state.data.filter((elem) => elem.category === "women's clothing")
            }
        },
        search: (state, action) => {
            const term = action.payload?.toLowerCase() || ""
            if (!term) {
                state.search = null
                return
            }
            state.search = state.categorique.filter((elem) => elem.title.toLowerCase().includes(term))
        },
        start:(state,action)=>{
            state.data=action.payload
        }
    },
})

export const { add, categorique, search , start} = fonction.actions
export default fonction.reducer