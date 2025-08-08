
import Hero from './hero'
import About from './about'
import Services from './services'
import Portfolio from './portfolio'
import Contact from './contact'
function Home() {



  return (
    <div className="bg-white">
      <main className="pt-20">
        <div className="relative">
          <Hero />
          <About />
          <Services />
         
          <Portfolio />
          <Contact />
        </div>
      </main>
    </div>
  )
}

export default Home
