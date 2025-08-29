import React from 'react'
import Header from './components/header/Header'
import Hero from './components/hero/Hero'
import { Route, Routes } from 'react-router-dom'
import About from './pages/about/About'
import Prising from './pages/prising/Prising'
import Work from './pages/work/Work'
import Blog from './pages/blog/Blog'
import Home from './pages/home/Home'

const App = () => {
  return (
    <>
    <Header/>

    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/prising' element={<Prising/>}/>
      <Route path='/work' element={<Work/>}/>
      <Route path='/blog' element={<Blog/>}/>
    </Routes>
    </>
  )
}

export default App