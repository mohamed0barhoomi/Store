
import './App.css';
import { useEffect, useState } from 'react';
import axios from "axios";
import Home_page from './Home_page';
import Navb from './Nav';
import { Route, Routes } from 'react-router';
import Contact from './Contact';
import List_card from './List_card';
import Navb_prod from './Navb_prod';
import Panel from './Panel';

function App() {
  const [data,setData]=useState([])
  useEffect(()=>{
    axios.get("https://fakestoreapi.com/products").then((elem)=>{setData(elem.data)}).then((elem)=>{console.error(elem)})
  },[])

  return (
    <div className="App">
      <Routes>
        <Route path='/' element={
           <>
          <Navb/>
          <Home_page data={data}/>
          </>} />
          <Route path='/contact'element={<Contact/> }/>
          <Route path="/produit" element={<>
          <Navb_prod/>
          <List_card data={data} />
          </>} />
          <Route path='/panel' element={<>
          <Navb_prod />
          <Panel />
          </>} />
      </Routes>
      
     
    </div>
  );
}
export default App;
