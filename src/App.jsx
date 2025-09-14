import { Button } from "@/components/ui/button"
import './App.css'
import Hero from "./components/ui/custom/Hero"
import React, { useState } from 'react';


function App() {
  const [count,setCount] = useState(0)
  return (
    <>
       {/* Hero */}
       <Hero/>
    </>
    
  )
}

export default App