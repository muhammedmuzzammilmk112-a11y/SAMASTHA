import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Globe, Moon, Sun, ShieldCheck } from 'lucide-react'
import './Navigation.css'

const Navigation = ({ onLoginOpen, isLoggedIn }) => {
    const [scrolled, setScrolled] = useState(false)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [isDark, setIsDark] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const toggleTheme = () => {
        const newDark = !isDark
        setIsDark(newDark)
        document.documentElement.setAttribute('data-theme', newDark ? 'dark' : 'light')
    }

    const navLinks = [
        { name: 'Leadership', href: '#leadership' },
        { name: 'Wings', href: '#wings' },
        { name: 'Legacy', href: '#legacy' },
        { name: 'Archive', href: '#archive' },
        { name: 'Expo', href: '#expo' },
        { name: 'App', href: '#app' },
    ]

    return (
        <nav className={`nav-wrapper ${scrolled ? 'nav-scrolled' : ''}`}>
            <div className="nav-container">
                <div className="nav-logo serif">
                    SAMASTHA <span className="gold-text">100</span>
                </div>

                <div className="nav-links-desktop">
                    {navLinks.map((link) => (
                        <a key={link.name} href={link.href} className="nav-link">
                            {link.name}
                        </a>
                    ))}
                    <div className="nav-controls">
                        {isLoggedIn ? (
                            <div className="logged-in-badge">
                                <ShieldCheck size={16} /> Verified
                            </div>
                        ) : (
                            <button className="login-nav-btn" onClick={onLoginOpen}>Login</button>
                        )}
                        <button className="lang-toggle">
                            <Globe size={18} /> EN
                        </button>
                        <button className="theme-toggle" onClick={toggleTheme}>
                            {isDark ? <Sun size={18} /> : <Moon size={18} />}
                        </button>
                    </div>
                </div>

                <button
                    className="mobile-toggle"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
                </button>
            </div>

            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        className="mobile-menu"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                    >
                        <div className="mobile-links">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="mobile-link"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </a>
                            ))}
                            <div className="mobile-controls">
                                <button className="btn-gold" onClick={() => { onLoginOpen(); setMobileMenuOpen(false); }}>
                                    {isLoggedIn ? 'Verified Access' : 'Staff Login'}
                                </button>
                                <button className="btn-primary" onClick={toggleTheme}>
                                    {isDark ? 'Light Mode' : 'Dark Mode'}
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    )
}

export default Navigation
