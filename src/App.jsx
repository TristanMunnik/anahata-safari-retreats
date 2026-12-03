import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Destinations from './components/Destinations.jsx'
import Footer from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import Nav from './components/Nav.jsx'
import Packages from './components/Packages.jsx'
import PhotoBand from './components/PhotoBand.jsx'
import Testimonials from './components/Testimonials.jsx'
import WhyChooseUs from './components/WhyChooseUs.jsx'

export default function App() {
  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <Destinations />
        <PhotoBand />
        <WhyChooseUs />
        <HowItWorks />
        <Packages />
        <Testimonials />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
