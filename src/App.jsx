

import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Header from './Header'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Homepage from './Home'
import LOGIN from './Login'
import Invoice from './invoice'
import CUSTOMER from './customer'




function App() {

    const [customerlist, setcustomerlist] = useState([]);
 
  

  return (
    <>
  

    <Routes>
        <Route  path="/" element={<LOGIN></LOGIN>}></Route>

      <Route path="/homepage"  element={<Homepage></Homepage>}   ></Route>
      <Route path="/invoice"  element={<Invoice   customerlist={customerlist}   setcustomerlist={setcustomerlist}></Invoice>}   ></Route>

        <Route path="/customer"  element={<CUSTOMER   customerlist={customerlist}>  </CUSTOMER>}   ></Route>
    
    </Routes>
    
  
     
    </>
  )
}

export default App;












































