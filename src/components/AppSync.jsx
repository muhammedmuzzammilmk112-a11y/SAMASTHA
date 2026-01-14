import React from 'react'
import { motion } from 'framer-motion'
import { Users, FileCheck, ShieldCheck, Map, Globe } from 'lucide-react'
import './AppSync.css'

const AppSync = () => {
    const features = [
        { icon: <Users size={24} />, title: 'Professional Majlis', desc: 'Join scholarly discussions from anywhere in the world.' },
        { icon: <FileCheck size={24} />, title: 'Centenary Service', desc: 'Secure your spot in the official centenary volunteer wing.' },
        { icon: <Map size={24} />, title: 'Digital Map', desc: 'Real-time navigation and pavilion alerts for the Kuniya site.' },
        { icon: <ShieldCheck size={24} />, title: 'Legacy Membership', desc: 'Digital ID cards for all active Samastha members.' },
        { icon: <Globe size={24} />, title: 'Social Sync', desc: 'Directly linked with official organization feeds.' },
    ]

    return (
        <div className="app-sync-container">
            <div className="app-content-layout">
                <div className="app-text">
                    <h2 className="serif">Legacy in your Pocket</h2>
                    <p className="subtitle">The Samastha Centenary App. Perfectly optimized for Android & light-speed performance.</p>

                    <div className="features-grid">
                        {features.map((f, i) => (
                            <div key={i} className="feature-item">
                                <div className="feature-icon">{f.icon}</div>
                                <div className="feature-info">
                                    <h4>{f.title}</h4>
                                    <p>{f.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="download-links">
                        <a href="#" className="google-play-btn">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Get it on Google Play" />
                        </a>
                    </div>
                </div>

                <div className="app-mockup">
                    <motion.div
                        className="phone-frame"
                        initial={{ rotateY: -30, opacity: 0 }}
                        whileInView={{ rotateY: -15, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                    >
                        <div className="phone-screen">
                            <div className="phone-header">
                                <div className="phone-logo serif">SAMASTHA 100</div>
                            </div>
                            <div className="phone-body">
                                <div className="phone-card"></div>
                                <div className="phone-row">
                                    <div className="phone-card-mini"></div>
                                    <div className="phone-card-mini"></div>
                                </div>
                                <div className="phone-nav">
                                    <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#ddd' }}></div>
                                    <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#ddd' }}></div>
                                    <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#ddd' }}></div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}

export default AppSync
