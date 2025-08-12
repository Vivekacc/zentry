// import React from 'react'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import NavBar from './components/NavBar.jsx'
import Features from './components/Features.jsx'
import Story from './components/Story.jsx'
import Footer from './components/Footer.jsx'
import ReactLenis, { useLenis } from 'lenis/react'
const App = () => {
   const lenis = useLenis((lenis) => {
    // called every scroll
    // console.log(lenis)
  })
  return (
    <ReactLenis root>
    <main className=' relative min-h-screen w-screen overflow-x-hidden'>
      <NavBar/>
      <Hero/>
      <About/>
      <Features/>
      <Story/>
      <Footer/>
    </main>
    </ReactLenis>
  )
}

export default App