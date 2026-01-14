import React from 'react';
import { motion } from 'framer-motion';
import { Target, Compass, Award, ShieldCheck } from 'lucide-react';
import './MissionVision.css';

const MissionVision = () => {
    const highlights = [
        {
            type: 'Mission',
            icon: <Target size={32} />,
            title: 'Our Mission',
            content: 'To preserve and propagate the pristine teachings of Islam through traditional scholarship, while empowering the community with moral, social, and educational excellence.',
            color: 'var(--emerald)'
        },
        {
            type: 'Vision',
            icon: <Compass size={32} />,
            title: 'Our Vision',
            content: 'Building a globally connected, spiritually anchored society that balances tradition with modern challenges, guided by the enlightened leadership of the Ahl al-Sunnah wal Jama’ah.',
            color: 'var(--gold)'
        },
        {
            type: 'Legacy',
            icon: <Award size={32} />,
            title: 'Our Legacy',
            content: 'A century of unwavering commitment to truth, managing the world’s most organized religious education system and fostering a generation of ethical leaders.',
            color: 'var(--emerald-dark)'
        }
    ];

    return (
        <div className="mission-vision-container">
            <div className="highlights-grid">
                {highlights.map((item, idx) => (
                    <motion.div
                        key={idx}
                        className="highlight-card luxury-card"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.2 }}
                    >
                        <div className="highlight-icon-frame" style={{ '--accent-color': item.color }}>
                            {item.icon}
                        </div>
                        <h3 className="serif">{item.title}</h3>
                        <p className="highlight-text">{item.content}</p>
                        <div className="highlight-footer">
                            <ShieldCheck size={16} /> 100 Years of Excellence
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default MissionVision;
