import { useEffect, useState } from 'react'
import Header from './components/header'
import Loader from './components/loader'
import { Route, Routes } from 'react-router-dom'
import Home from './components/home'
import Hero from './components/hero'
import About from './components/about'
import Services from './components/services'
import Portfolio from './components/portfolio'
import Contact from './components/contact'
import Footer from './components/footer'


function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2500)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return <Loader />
  }

  return (
    <div className="bg-white">
      <Header />
      <Routes>
        <Route index path="/" element={<Home />} />
        <Route path="/about-me" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/my-work" element={<Portfolio />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
