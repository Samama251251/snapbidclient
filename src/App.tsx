import { useCallback } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Header } from './components/common/header'
import { HeroSection } from './components/landing/hero-section'
import { FeaturesSection } from './components/landing/features-section'
import { SportsShowcase } from './components/landing/sports-showcase'
import { CtaSection } from './components/landing/cta-section'
import { Footer } from './components/common/footer'
import { SignupPage } from './pages/signup-page'
import { LoginPage } from './pages/login-page'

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
      <Header />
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
