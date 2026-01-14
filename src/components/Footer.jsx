import React from 'react'
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react'
import './Footer.css'

const Footer = () => {
    const socialLinks = [
        {
            name: 'Facebook',
            icon: <Facebook size={24} />,
            url: 'https://facebook.com/samasthaofficial',
            color: '#1877F2'
        },
        {
            name: 'Instagram',
            icon: <Instagram size={24} />,
            url: 'https://instagram.com/samasthaofficial',
            color: '#E4405F'
        },
        {
            name: 'YouTube',
            icon: <Youtube size={24} />,
            url: 'https://youtube.com/@SamasthaKeralaJemiyyathulUlama',
            color: '#FF0000'
        },
        {
            name: 'WhatsApp',
            icon: <MessageCircle size={24} />,
            url: 'https://wa.me/914841234567',
            color: '#25D366'
        },
        {
            name: 'Telegram',
            icon: <Send size={24} />,
            url: 'https://t.me/samasthaofficial',
            color: '#0088cc'
        }
    ]

    return (
        <footer className="footer-wrap">
            <div className="footer-content">
                <div className="footer-brand">
                    <h2 className="serif">SAMASTHA 100</h2>
                    <p>Celebrating a century of spiritual guidance, scholastic excellence, and social service. The 100th anniversary of Samastha Kerala Jamiyyathul Ulama is a global landmark in Islamic history.</p>

                    <div className="social-links-grid">
                        {socialLinks.map((social) => (
                            <a
                                key={social.name}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="social-icon-btn"
                                aria-label={`Connect on ${social.name}`}
                                style={{ '--brand-color': social.color }}
                            >
                                {social.icon}
                                <span className="social-tooltip">{social.name}</span>
                            </a>
                        ))}
                    </div>
                </div>

                <div className="footer-links">
                    <h4 className="serif">Legacy Hub</h4>
                    <ul>
                        <li><a href="#full-info">Who We Are</a></li>
                        <li><a href="#legacy">History Timeline</a></li>
                        <li><a href="#archive">Digital Archive</a></li>
                        <li><a href="#expo">Global Expo 2026</a></li>
                    </ul>
                </div>

                <div className="footer-links">
                    <h4 className="serif">Official Portals</h4>
                    <ul>
                        <li><a href="https://suprabhaatham.com/" target="_blank" rel="noopener noreferrer">Suprabhaatham Daily</a></li>
                        <li><a href="https://samastha.info/" target="_blank" rel="noopener noreferrer">SKIMVB (Education Board)</a></li>
                        <li><a href="https://skssf.in/" target="_blank" rel="noopener noreferrer">SKSSF (Students)</a></li>
                        <li><a href="https://sksbv.com/" target="_blank" rel="noopener noreferrer">SKSBV (Balavedi)</a></li>
                        <li><a href="https://sysstate.com/" target="_blank" rel="noopener noreferrer">SYS (Youth Wing)</a></li>
                    </ul>
                </div>

                <div className="footer-contact">
                    <h4 className="serif">Get in Touch</h4>
                    <div className="contact-item">
                        <MapPin size={22} color="#D4AF37" />
                        <span>Kuniya, Kasaragod, Kerala - 671316</span>
                    </div>
                    <div className="contact-item">
                        <Phone size={22} color="#D4AF37" />
                        <span>+91 484 2700 100 (Central HQ)</span>
                    </div>
                    <div className="contact-item">
                        <Mail size={22} color="#D4AF37" />
                        <span>connect@samastha100.org</span>
                    </div>

                    <div className="newsletter-box">
                        <input type="email" placeholder="Subscribe for updates" />
                        <button className="btn-send"><Send size={20} /></button>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="footer-copyright">
                    <p>&copy; 2026 Samastha Kerala Jamiyyathul Ulama. All Rights Reserved.</p>
                    <div className="footer-legal">
                        <a href="#">Privacy</a>
                        <a href="#">Legal Info</a>
                    </div>
                </div>
                <p className="legacy-credit">Crafted by Samastha Digital Wing.</p>
            </div>

            <a
                href="https://wa.me/914841234567"
                target="_blank"
                rel="noopener noreferrer"
                className="floating-whatsapp"
                title="24/7 Scholar Support"
            >
                <MessageCircle size={36} />
                <span className="pulse-ring"></span>
            </a>
        </footer>
    )
}

export default Footer
