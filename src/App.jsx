import { useState } from 'react'

import './App.css'
import Navbar from './components/common/layout/Navbar'
import Hero from './components/common/layout/Hero'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Navbar/>
     <Hero/>
    </>
  )
}

export default App
