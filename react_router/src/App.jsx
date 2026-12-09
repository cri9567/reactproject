
import './App.css'
import Header from './components/Header'
import About from './pages/About'
import Home from './pages/Home'
import Contact from './pages/Contact'
import Menu from './components/Menu'
import Login from './pages/Login'
import Product1 from './pages/Product1'
import Product2 from './pages/Product2'

import { Router, Route, Routes } from 'react-router-dom'
import NotFound from './pages/NotFound'

function App() {


  return (
    <>
      <Header>
        <Menu />
      </Header>
      <hr />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/login' element={<Login />} />
        <Route path='/product1' element={<Product1 />} />
        <Route path='/product2/:code/detail/:q' element={<Product2 />} />
        <Route path='*' element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App
