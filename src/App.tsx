import { useCallback } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Header } from './components/header'
import { HeroSection } from './components/hero-section'
import { FeaturesSection } from './components/features-section'
import { SportsShowcase } from './components/sports-showcase'
import { CtaSection } from './components/cta-section'
import { Footer } from './components/footer'
import { SignupPage } from './components/signup-page'
import { LoginPage } from './components/login-page'

function HomePage() {
  const handleGetStarted = useCallback(() => {
    // TODO: Navigate to room creation page
    console.log('Get Started clicked')
  }, [])

  const handleCreateRoom = useCallback(() => {
    // TODO: Navigate to room creation page
    console.log('Create Room clicked')
  }, [])

  return (
    <>
      <Header onGetStarted={handleGetStarted} />
      <main>
        <HeroSection onCreateRoom={handleCreateRoom} />
        <FeaturesSection />
        <SportsShowcase />
        <CtaSection onGetStarted={handleGetStarted} />
      </main>
      <Footer />
    </>
  )
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-base-100">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
