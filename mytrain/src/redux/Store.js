import { configureStore } from "@reduxjs/toolkit";
import { fonction } from "./action/Reducer";


export default configureStore({reducer:{"produit": fonction.reducer}})