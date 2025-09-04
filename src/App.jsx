// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

import Hotels from "./components/Hotels";
import HotelForm from "./components/HotelForm"; 


const App = () => {
  return (
    <main>
      <HotelForm />
      <Hotels /> 
    </main>
  )
}
export default App; 
