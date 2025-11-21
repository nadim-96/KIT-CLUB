import React from 'react'

import Hero from '../Component/Hero'
import ProductSlider from '../Component/ProductSlider'
import MostPopular from '../Component/MostPopular'


function Home() {
  return (
    <div>
        
        <Hero></Hero>
        <ProductSlider></ProductSlider>
       <MostPopular></MostPopular>
    </div>
  )
}

export default Home