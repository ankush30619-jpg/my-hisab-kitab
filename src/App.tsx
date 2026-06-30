import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Hero } from './sections/Hero'
import { TrustedBy } from './sections/TrustedBy'
import { ProblemSolution } from './sections/ProblemSolution'
import { Features } from './sections/Features'
import { HowItWorks } from './sections/HowItWorks'
import { BusinessCategories } from './sections/BusinessCategories'
import { WhyUs } from './sections/WhyUs'
import { SavingsCalculator } from './sections/SavingsCalculator'
import { Stats } from './sections/Stats'
import { Comparison } from './sections/Comparison'
import { Testimonials } from './sections/Testimonials'
import { Pricing } from './sections/Pricing'
import { FAQ } from './sections/FAQ'
import { FinalCTA } from './sections/FinalCTA'
import { Login } from './pages/Login'
import { Signup } from './pages/Signup'
import { PricingPage } from './pages/PricingPage'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'

function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <TrustedBy />
        <ProblemSolution />
        <Features />
        <HowItWorks />
        <BusinessCategories />
        <WhyUs />
        <SavingsCalculator />
        <Stats />
        <Comparison />
        <Testimonials />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
