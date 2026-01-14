import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Award, Users, Globe, Landmark, Scroll } from 'lucide-react';
import './FullSamasthaInfo.css';

const FullSamasthaInfo = () => {
  const infoCards = [
    {
      icon: <Landmark size={28} />,
      title: "The Shura Council",
      desc: "Guided by the 'Mushawara', a body of 40 supreme scholars who ensure every community decision aligns with Shafi'i jurisprudence and millenarian tradition."
    },
    {
      icon: <BookOpen size={28} />,
      title: "Educational Empire",
      desc: "Managing over 10,000 Madrasas and 1.5 million students with a world-class curriculum that blends spiritual depth with modern ethics."
    },
    {
      icon: <Award size={28} />,
      title: "Scholarly Wings",
      desc: "Includes the SKIMVB (Madrasa Board), SKSSF (Students), and SYS (Youth), each providing specialized leadership across all social strata."
    },
    {
      icon: <Users size={28} />,
      title: "Social Welfare",
      desc: "Operating wide networks of orphanages, colleges, and medical charity cells that serve humanity without cultural or religious bias."
    },
    {
      icon: <Globe size={28} />,
      title: "Global Reach",
      desc: "From the Gulf to European networks, Samastha provides a moral anchor for millions of Malayali Muslims living abroad."
    },
    {
      icon: <Scroll size={28} />,
      title: "Centenary Goal",
      desc: "The 2026 Summit will unveil 'Vision 2050', a roadmap for the digital future of Islamic heritage and community empowerment."
    }
  ];

  return (
    <div className="full-info-container">
      <div className="section-header">
        <span className="gold-text-small">BEHIND THE CENTURY</span>
        <h2 className="serif">Legacy Infrastructure</h2>
        <p>A comprehensive look into the world's most organized non-governmental Islamic traditionalist body.</p>
      </div>

      <div className="info-grid">
        {infoCards.map((card, idx) => (
          <motion.div
            key={idx}
            className="info-card luxury-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.6 }}
          >
            <div className="card-icon-frame">{card.icon}</div>
            <h3 className="serif">{card.title}</h3>
            <p>{card.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default FullSamasthaInfo;
