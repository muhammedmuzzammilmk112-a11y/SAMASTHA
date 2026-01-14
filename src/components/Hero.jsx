import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import './Hero.css'

const Hero = () => {
    const [timeLeft, setTimeLeft] = useState({
        days: 0, hours: 0, minutes: 0, seconds: 0
    })

    useEffect(() => {
        const targetDate = new Date('January 30, 2026 00:00:00').getTime()

        const timer = setInterval(() => {
            const now = new Date().getTime()
            const distance = targetDate - now

            setTimeLeft({
                days: Math.floor(distance / (1000 * 60 * 60 * 24)),
                hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
                seconds: Math.floor((distance % (1000 * 60)) / 1000)
            })

            if (distance < 0) clearInterval(timer)
        }, 1000)

        return () => clearInterval(timer)
    }, [])

    return (
        <section className="hero-section">
            <div className="hero-video-bg">
                <video
                    autoPlay
                    muted
                    loop
                    className="hero-video"
                    poster="https://images.unsplash.com/photo-1542640244-7e6724a053c5?auto=format&fit=crop&q=80&w=1920"
                >
                    {/* Using a majestic mosque backdrop reflecting the grand identity of Samastha */}
                    <source src="https://assets.mixkit.co/videos/preview/mixkit-grand-mosque-of-the-city-at-night-42146-large.mp4" type="video/mp4" />
                </video>
            </div>

            <div className="hero-overlay"></div>

            <div className="hero-content">
                <motion.span
                    className="hero-subtitle"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    Samastha Shadhapthi Sandesha Yathra
                </motion.span>

                <motion.h1
                    className="hero-title serif"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    The Journey of <br /> <span className="gold-text">A Century</span>
                </motion.h1>

                <motion.p
                    className="hero-description"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.4 }}
                >
                    Tracing the 100-year legacy of Samastha Kerala Jamiyyathul Ulama. Following the historic Centenary Message Caravan as it nears its grand destination.
                </motion.p>

                <motion.div
                    className="countdown-container"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    {Object.entries(timeLeft).map(([label, value]) => (
                        <div key={label} className="countdown-item">
                            <span className="count">{value.toString().padStart(2, '0')}</span>
                            <span className="label">{label}</span>
                        </div>
                    ))}
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1 }}
                >
                    <a href="#full-info" className="btn-gold">Explore the History</a>
                </motion.div>
            </div>

            <motion.div
                className="scroll-indicator"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
                <ChevronDown size={40} color="#D4AF37" />
            </motion.div>
        </section>
    )
}

export default Hero
