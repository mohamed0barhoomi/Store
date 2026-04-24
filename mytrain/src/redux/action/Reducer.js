import { createSlice } from "@reduxjs/toolkit"
import axios from "axios"
import { useEffect, useState } from "react"


export const fonction = createSlice({
    name: "produit",
    initialState: { data: [],
         search: null,
          panel: [],
          categ: [] ,
          state_p: false },
    reducers: {
        add: (state, action) => {
            state.panel.push(action.payload)
        },
        categorique: (state, action) => {
            const categ = action.payload
            if (categ === "All") {
                if((!state.state_p))
               { state.categ = state.data
                state.search = null
                return}
                else
                {state.categ = state.panel
                state.search = null
                }
            } else if (categ == "Electronics") {
                if(!state.state_p)
                state.categ = state.data.filter((elem) => elem.category === "electronics")
                else 
                state.categ = state.panel.filter((elem) => elem.category === "electronics")
            } else if (categ == "Jewelery") {
                    if(!state.state_p)
                state.categ = state.data.filter((elem) => elem.category === "jewelery")
                else
                state.categ = state.panel.filter((elem) => elem.category === "jewelery")
            } else if (categ == "Men's Clothing") {
                if(!state.state_p)
                state.categ = state.data.filter((elem) => elem.category === "men's clothing")
               else
                state.categ = state.panel.filter((elem) => elem.category === "men's clothing")
            } else if (categ == "Women's Clothing") {
                if(!state.state_p)
                state.categ = state.data.filter((elem) => elem.category === "women's clothing")
                else
                state.categ = state.panel.filter((elem) => elem.category === "women's clothing")
            }
            state.search = null
        },
        search: (state, action) => {
            const term = action.payload?.toLowerCase() || ""
            if (!term) {
                state.search = null
                return
            }
            if (!state.state_p) {
                state.search = state.categ.filter((elem) => elem.title.toLowerCase().includes(term))
                return
            }

            const source = state.categ.length ? state.categ : state.panel
            state.search = source.filter((elem) => elem.title.toLowerCase().includes(term))
            },
        start:(state,action)=>{
            state.state_p=false
            state.data=action.payload
            state.categ=action.payload
        },
        start_panel:(state,action)=>{
            state.state_p=true
            state.search = null
            state.categ = []
        }
    },
})

export const { add, categorique, search , start, start_panel} = fonction.actions
export default fonction.reducer