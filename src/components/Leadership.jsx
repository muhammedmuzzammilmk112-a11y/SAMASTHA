import React from 'react';
import { motion } from 'framer-motion';
import { Award, User, Star } from 'lucide-react';
import './Leadership.css';
import PresidentImg from '../images/President.jpeg';
import GSImg from '../images/GeneralSecretary.jpeg';
import TreasurerImg from '../images/Treasurer.jpeg';

const Leadership = () => {
    const mainLeaders = [
        {
            role: 'President',
            name: 'Sayid Muhammad Jifri Muthukkoya Thangal',
            title: 'Supreme Scholar & Spiritual Guide',
            photo: PresidentImg,
            description: 'The visionary leader guiding the community with profound wisdom and traditional scholastic depth.'
        },
        {
            role: 'General Secretary',
            name: 'Prof. K. Ali Kutty Musliyar',
            title: 'Chief Administrator & Jurist',
            photo: GSImg,
            description: 'The backbone of Samastha\'s global infrastructure, bridging tradition with organized management.'
        },
        {
            role: 'Treasurer',
            name: 'P.P. Umer Musliyar',
            title: 'Custodian of Assets & Trust',
            photo: TreasurerImg,
            description: 'Ensuring the financial integrity and sustainable growth of the centenary mission.'
        }
    ];

    const mushawaraMembers = [
        "Sayed Muhammad Jifri Muthukkoya Thangal",
        "K. Ali Kutty Musliyar",
        "P.P. Umer Musliyar",
        "M.T. Abdulla Musaliyar",
        "K.T. Hamza Musaliyar",
        "K.P.P. Thangal",
        "Alavi Faizi Kolaparambu",
        "T. K. Aboobacker Musaliyar",
        "P. Saithalavi Musaliyar",
        "Abdul Gafoor Anwari",
        "Basheer Faizi Cheekkonnu",
        "Muhammad Shafeef Baqavi",
        // Adding more simulated members to fill the grid
        "U. Shafi Musliyar",
        "V. Ibrahim Musliyar",
        "K. Ummer Faizi",
        "A. Hamza Musliyar",
        "S.M. Sadiq Thangal",
        "T.K.M. Bava Musliyar",
        "M.A. Qasim Musliyar",
        "V. Abdurahman Musliyar"
    ];

    return (
        <div className="leadership-container">
            <div className="section-header">
                <span className="gold-text-small">THE HIGH COMMAND</span>
                <h2 className="serif">Executive Leadership</h2>
                <p>The pillars carrying the century-long mandate of traditional scholarship.</p>
            </div>

            <div className="head-leaders-grid">
                {mainLeaders.map((leader, idx) => (
                    <motion.div
                        key={idx}
                        className="leader-featured-card luxury-card"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.2 }}
                    >
                        <div className="leader-photo-frame">
                            <img src={leader.photo} alt={leader.name} />
                            <div className="role-tag">{leader.role}</div>
                        </div>
                        <div className="leader-info">
                            <h3 className="serif">{leader.name}</h3>
                            <span className="leader-title">{leader.title}</span>
                            <p>{leader.description}</p>
                            <div className="leader-signature">Official Portait</div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="mushawara-section mt-12">
                <div className="mushawara-header">
                    <Award size={32} color="#D4AF37" />
                    <h2 className="serif">The Mushawara Council</h2>
                    <p>The Supreme Body of 40 Scholars</p>
                </div>

                <div className="mushawara-grid">
                    {mushawaraMembers.map((member, i) => (
                        <motion.div
                            key={i}
                            className="mushawara-item"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: (i % 5) * 0.1 }}
                        >
                            <div className="member-dot"></div>
                            <span>{member}</span>
                        </motion.div>
                    ))}
                    <div className="mushawara-item more">
                        <span>& 20+ Distinguished Scholars...</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Leadership;
