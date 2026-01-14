import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Camera, Video, FileText, ExternalLink, Globe, Youtube } from 'lucide-react'
import './DigitalArchive.css'

const DigitalArchive = () => {
    const [filter, setFilter] = useState('all')

    const mediaItems = [
        {
            id: 1,
            type: 'document',
            title: 'Samastha Constitution (Dastur)',
            url: 'https://images.unsplash.com/photo-1544640808-32ca72ac7f37?auto=format&fit=crop&q=80&w=800',
            link: 'https://samastha.info/downloads'
        },
        {
            id: 2,
            type: 'video',
            title: 'Samastha Centenary Official Teaser',
            url: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800',
            link: 'https://www.youtube.com/user/samsthaonline'
        },
        {
            id: 3,
            type: 'document',
            title: 'Madrasa Textbook Catalogue 2025-26',
            url: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=800',
            link: 'https://samastha.info/downloads'
        },
        {
            id: 4,
            type: 'photo',
            title: 'Historic 1926 Foundation Meet',
            url: 'https://images.unsplash.com/photo-1590076214667-cda933b918ae?auto=format&fit=crop&q=80&w=800',
            link: '#'
        },
        {
            id: 5,
            type: 'document',
            title: 'MSR Details Circular 2025',
            url: 'https://images.unsplash.com/photo-1583522684984-7ef41624731d?auto=format&fit=crop&q=80&w=800',
            link: 'https://samastha.info/downloads'
        },
        {
            id: 6,
            type: 'video',
            title: 'Message Caravan Highlights',
            url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=800',
            link: 'https://www.youtube.com/user/samsthaonline'
        },
    ]

    const filteredItems = filter === 'all' ? mediaItems : mediaItems.filter(i => i.type === filter)

    return (
        <div className="archive-wrapper">
            <div className="archive-filters">
                {['all', 'photo', 'video', 'document'].map((f) => (
                    <button
                        key={f}
                        className={`filter-btn ${filter === f ? 'active' : ''}`}
                        onClick={() => setFilter(f)}
                    >
                        {f === 'all' ? 'Everything' : f.charAt(0).toUpperCase() + f.slice(1) + 's'}
                    </button>
                ))}
            </div>

            <div className="official-media-links">
                <a href="https://www.youtube.com/user/samsthaonline" target="_blank" rel="noopener noreferrer" className="media-link-card">
                    <Youtube size={24} /> Official YouTube
                </a>
                <a href="https://samastha.info/" target="_blank" rel="noopener noreferrer" className="media-link-card">
                    <Globe size={24} /> Official Website
                </a>
            </div>

            <motion.div layout className="masonry-grid">
                <AnimatePresence mode="popLayout">
                    {filteredItems.map((item) => (
                        <motion.div
                            key={item.id}
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.5 }}
                            className="grid-item"
                        >
                            <div className="media-card">
                                <img src={item.url} alt={item.title} />
                                <div className="media-overlay">
                                    <div className="media-icon">
                                        {item.type === 'photo' && <Camera size={22} />}
                                        {item.type === 'video' && <Video size={22} />}
                                        {item.type === 'document' && <FileText size={22} />}
                                    </div>
                                    <h4 className="serif">{item.title}</h4>
                                    <a href={item.link} target="_blank" rel="noopener noreferrer" className="view-link">
                                        Open Resource <ExternalLink size={16} />
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>

            <div className="archive-cta">
                <a href="https://samastha.info/downloads" target="_blank" rel="noopener noreferrer" className="btn-primary">
                    View Full Document Vault
                </a>
            </div>
        </div>
    )
}

export default DigitalArchive
