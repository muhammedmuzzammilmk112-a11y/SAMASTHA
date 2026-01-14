import React, { useState, useEffect } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Download, MapPin, Search } from 'lucide-react'
import './App.css'

// Internal Components
import Hero from './components/Hero'
import Navigation from './components/Navigation'
import Timeline from './components/Timeline'
import DigitalArchive from './components/DigitalArchive'
import ExpoDashboard from './components/ExpoDashboard'
import AppSync from './components/AppSync'
import CommunityFeed from './components/CommunityFeed'
import Footer from './components/Footer'
import LoginModal from './components/LoginModal'
import FullSamasthaInfo from './components/FullSamasthaInfo'
import Leadership from './components/Leadership'
import SubWings from './components/SubWings'
import HistoryMalayalam from './components/HistoryMalayalam'
import MissionVision from './components/MissionVision'
import AcademicPrograms from './components/AcademicPrograms'
import CustomCursor from './components/CustomCursor'

function App() {
  const [isLoginOpen, setIsLoginOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.ctrlKey && e.key === 'l') {
        setIsLoginOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  return (
    <div className="app-container">
      <CustomCursor />
      <motion.div className="scroll-progress-bar" style={{ scaleX }} />
      <Navigation onLoginOpen={() => setIsLoginOpen(true)} isLoggedIn={isLoggedIn} />

      <main>
        <Hero />

        {/* News Ticker */}
        <div className="news-ticker-bar">
          <div className="ticker-label">LIVE NEWS</div>
          <marquee className="ticker-content" behavior="scroll" direction="left">
            +++ Samastha Centenary Grand Summit scheduled for Jan 30, 2026 +++ Global Expo pavilions at Kuniya nearing 95% completion +++ Media Caravan enters Malabar region to massive reception +++ Registration for Professional Majlis now open +++
          </marquee>
        </div>

        <section id="mission-vision" className="section-mission">
          <MissionVision />
          <div className="section-connector"></div>
        </section>

        <section id="full-info" className="section-info">
          <FullSamasthaInfo />
          <div className="section-connector"></div>
        </section>

        <section id="history-ml" className="section-history-ml">
          <HistoryMalayalam />
          <div className="section-connector"></div>
        </section>

        <section id="leadership" className="section-leadership luxury-pattern">
          <Leadership />
          <div className="section-connector"></div>
        </section>

        <section id="academic" className="section-academic">
          <AcademicPrograms />
          <div className="section-connector"></div>
        </section>

        <section id="wings" className="section-wings">
          <SubWings />
          <div className="section-connector"></div>
        </section>

        <section id="legacy" className="section-timeline">
          <Timeline />
          <div className="section-connector"></div>
        </section>

        <section id="archive" className="section-archive">
          <div className="section-header">
            <h2 className="serif">The Digital Archive</h2>
            <p>A century of memories, preserved for generations.</p>
          </div>
          <DigitalArchive />
          <div className="section-connector"></div>
        </section>

        <section id="expo" className="section-expo">
          <ExpoDashboard />
          <div className="section-connector"></div>
        </section>

        <section id="app" className="section-app">
          <AppSync />
          <div className="section-connector"></div>
        </section>

        <section id="community" className="section-community">
          <CommunityFeed />
        </section>
      </main>

      <Footer />

      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLoginSuccess={() => setIsLoggedIn(true)}
      />

      {/* Sticky CTAs */}
      <div className="sticky-actions">
        {!isLoggedIn && (
          <motion.button
            onClick={() => setIsLoginOpen(true)}
            className="btn-primary sticky-btn login-trigger"
            whileHover={{ scale: 1.05 }}
          >
            <Search size={18} /> Staff Access
          </motion.button>
        )}
        <motion.a
          href="#expo"
          className="btn-primary sticky-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <MapPin size={18} /> Global Expo
        </motion.a>
        <motion.a
          href="#app"
          className="btn-gold sticky-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Download size={18} /> Download App
        </motion.a>
      </div>
    </div>
  )
}

export default App
