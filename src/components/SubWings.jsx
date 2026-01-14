import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Users, BookMarked, Landmark, Heart } from 'lucide-react';
import './SubWings.css';
import PresidentImg from '../images/President.jpeg';
import GSImg from '../images/GeneralSecretary.jpeg';

const SubWings = () => {
    const wings = [
        {
            name: 'SKSSF',
            full: 'Samastha Kerala Sunni Students Federation',
            icon: <GraduationCap size={32} />,
            desc: 'The powerful student wing fostering scholastic excellence and moral leadership.',
            leader: 'Syed Hameed Ali Shihab Thangal',
            role: 'Global President'
        },
        {
            name: 'SYS',
            full: 'Samastha Sunni Yuvajana Sangham',
            icon: <Users size={32} />,
            desc: 'The youth vanguard driving social service and community development projects.',
            leader: 'Sayyid Muhammad Jifri Muthukkoya Thangal',
            role: 'President',
            photo: PresidentImg
        },
        {
            name: 'SKIMVB',
            full: 'Samastha Kerala Islamtha Vidyabhyasa Board',
            icon: <BookMarked size={32} />,
            desc: 'Managing 10,000+ Madrasas with a globally recognized religious curriculum.',
            leader: 'K. Ali Kutty Musliyar',
            role: 'General Secretary',
            photo: GSImg
        },
        {
            name: 'SMA',
            full: 'Samastha Muslim Association',
            icon: <Landmark size={32} />,
            desc: 'Coordinating mosque management and community administrative structures.',
            leader: 'C.K.M. Sadiq Musliyar',
            role: 'General Secretary'
        }
    ];

    return (
        <div className="subwings-container">
            <div className="section-header">
                <span className="gold-text-small">AUXILIARY BODIES</span>
                <h2 className="serif">Wings of the Centenary</h2>
                <p>Dynamic sub-organizations carrying the mission across every segment of society.</p>
            </div>

            <div className="wings-grid">
                {wings.map((wing, idx) => (
                    <motion.div
                        key={idx}
                        className="wing-card luxury-card"
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1 }}
                    >
                        <div className="wing-icon-box">{wing.icon}</div>
                        <div className="wing-content">
                            <h3 className="serif">{wing.name}</h3>
                            <span className="wing-full-name">{wing.full}</span>
                            <p>{wing.desc}</p>

                            <div className="wing-leader-info">
                                <div className="leader-avatar">
                                    {wing.photo ? (
                                        <img src={wing.photo} alt={wing.leader} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
                                    ) : (
                                        <Users size={20} />
                                    )}
                                </div>
                                <div>
                                    <div className="leader-name">{wing.leader}</div>
                                    <div className="leader-role">{wing.role}</div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default SubWings;
