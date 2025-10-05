import React from 'react'
import Landing from './Landing'
import OrderSystem from './Ordersystem'
import { Route, Routes } from 'react-router-dom';

function App() {
  return (
    <>
    <Routes>

      <Route path='/' element={<Landing/>}/>
      <Route path='/order' element={<OrderSystem/>}/>

    </Routes>
    </>
  )
}

export default App