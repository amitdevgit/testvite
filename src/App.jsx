// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Register from './Register'
import Login from './Login'
import Dashboard from './Dashboard'
import Product from './Product'
import { ProductList } from './ProductList'
import { ProtectedRoute } from './ProtectedRoute'

function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Register/>}></Route>
        <Route path='/login' element={<Login/>} />
        <Route path='/dashboard' element={
          <ProtectedRoute>
            <Dashboard/>
            </ProtectedRoute>
            } />
        <Route path='/product' element={<ProtectedRoute><Product/></ProtectedRoute>} />
        <Route path='/productList' element={<ProtectedRoute><ProductList/></ProtectedRoute>} />
         <Route path='*' element={<Login/>} />
      </Routes>
    </>
  )
}

export default App
