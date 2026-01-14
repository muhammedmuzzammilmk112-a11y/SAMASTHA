import React from 'react';
import { motion } from 'framer-motion';
import { Shield, GraduationCap, Building2, Heart, Users, Globe } from 'lucide-react';
import './AcademicPrograms.css';

const AcademicPrograms = () => {
    const initiatives = [
        {
            category: 'Safety & Volunteerism',
            title: 'VIQAYA',
            icon: <Shield size={32} />,
            desc: 'The dedicated volunteer wing of SKSSF. Thousands of trained members ready for social service, disaster management, and community protection.',
            stats: '10,000+ Active Members'
        },
        {
            category: 'Higher Education',
            title: 'SNEC',
            icon: <GraduationCap size={32} />,
            desc: 'The Samastha National Education Council. A revolutionary integrated academic stream blending Shari\'a studies with UGC-recognized degrees.',
            stats: '100+ Affiliated Campuses'
        },
        {
            category: 'Administrative Network',
            title: 'SMA Institutions',
            icon: <Building2 size={32} />,
            desc: 'Coordinating thousands of mosques and local committees to ensure smooth religious and social administration.',
            stats: '6,000+ Mosque Units'
        },
        {
            category: 'Humanitarian Wing',
            title: 'Sahachari',
            icon: <Heart size={32} />,
            desc: 'The medical aid and humanitarian cell providing life-saving support and charity to the underprivileged regardless of faith.',
            stats: '₹10Cr+ Annual Aid'
        },
        {
            category: 'Student Hub',
            title: 'Trend SKSSF',
            icon: <Globe size={32} />,
            desc: 'Professional career guidance and educational empowerment wing for the new digital generation.',
            stats: '500+ Career Workshops'
        },
        {
            category: 'Social Leadership',
            title: 'Vikhaya Civil Service',
            icon: <Users size={32} />,
            desc: 'Training the next generation of community leaders for administrative excellence in national services.',
            stats: 'Leading Coaching Cells'
        }
    ];

    return (
        <div className="academic-container">
            <div className="section-header">
                <span className="gold-text-small">BEYOND THE MADRASA</span>
                <h2 className="serif">Educational & Social Empire</h2>
                <p>Exploring the vast network of colleges, volunteer wings, and humanitarian initiatives under Samastha.</p>
            </div>

            <div className="initiatives-grid">
                {initiatives.map((item, idx) => (
                    <motion.div
                        key={idx}
                        className="initiative-card luxury-card"
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1 }}
                    >
                        <div className="init-icon-frame">{item.icon}</div>
                        <div className="init-content">
                            <span className="init-category">{item.category}</span>
                            <h3 className="serif">{item.title}</h3>
                            <p>{item.desc}</p>
                            <div className="init-stats">
                                <span className="stats-tag">{item.stats}</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default AcademicPrograms;
