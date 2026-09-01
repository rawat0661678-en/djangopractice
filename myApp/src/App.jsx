import React from 'react'
import Navbar from './componant/Navbar'
import Carousel from './componant/Carousel'
import Footer from './componant/Footer'
import ProductCard from './componant/ProductCard'
import './App.css'

function App() {
  return (
    <div>

        <Navbar/>
        <Carousel/>
        <hr></hr>
        <ProductCard/>
        <Footer/>
    </div>
  )
}

export default App