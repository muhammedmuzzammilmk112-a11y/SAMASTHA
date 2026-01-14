import React from 'react'
import { motion } from 'framer-motion'
import { History, MapPin, Book, Users, Globe } from 'lucide-react'
import './Timeline.css'

const Timeline = () => {
    const milestones = [
        {
            year: '1926',
            title: 'The Foundation',
            description: 'Samastha Kerala Jamiyyathul Ulama was formed at Kozhikode (Town Hall) by prominent Shafi\'i scholars led by Varakkal Mullokoya Thangal to defend traditional Islam.',
            icon: <History size={24} />,
            location: 'Kozhikode'
        },
        {
            year: '1934',
            title: 'Mushawara Constitution',
            description: 'The supreme consultative body (Mushawara) was constitutionalized, establishing the 40-member scholar leadership that continues today.',
            icon: <Users size={24} />,
            location: 'Feroke'
        },
        {
            year: '1945',
            title: 'Educational Reformation',
            description: 'The landmark decision to centralize religious education. Planning for the Madrasa Education Board began here.',
            icon: <Book size={24} />,
            location: 'Karippur'
        },
        {
            year: '1951',
            title: 'Silver Jubilee',
            description: 'Marked 25 years of steady growth in Kerala. Consolidation of religious education through the Mushawara system became the priority.',
            icon: <History size={24} />,
            location: 'Tanur'
        },
        {
            year: '1961',
            title: 'Madrasa Board (SKIMVB)',
            description: 'Formalization of the Samastha Kerala Islamtha Vidyabhyasa Board, revolutionizing Madrasa education with textbooks and centralized exams.',
            icon: <Book size={24} />,
            location: 'Chelari'
        },
        {
            year: '1976',
            title: 'Golden Jubilee',
            description: 'Celebrated 50 years of service. Establishment of major educational institutes like Jamia Nooriya and expansion of social service wings.',
            icon: <History size={24} />,
            location: 'Kozhikode'
        },
        {
            year: '1989',
            title: 'SKSSF & SYS Formation',
            description: 'Strengthening the youth (SYS) and students (SKSSF) to carry forward the scholarly tradition in modern social contexts.',
            icon: <Users size={24} />,
            location: 'Kozhikode'
        },
        {
            year: '2001',
            title: 'Platinum Jubilee',
            description: 'Expanding global reach and modernizing educational infrastructure. The "Pravacy" wings were strengthened in Gulf countries.',
            icon: <Globe size={24} />,
            location: 'Thrissur'
        },
        {
            year: '2016',
            title: '90th Anniversary',
            description: 'The Alappuzha summit showcased Samastha\'s massive community influence and its role as the backbone of Kerala\'s communal harmony.',
            icon: <History size={24} />,
            location: 'Alappuzha'
        },
        {
            year: '2026',
            title: 'The Centenary Summit',
            description: 'A historic 100-year landmark. Launching the "Vision 2050" roadmap and hosting the International Grand Summit with global dignitaries.',
            icon: <Globe size={24} />,
            location: 'Kuniya, Kasaragod'
        }
    ]

    return (
        <div className="timeline-container">
            <div className="section-header">
                <h2 className="serif">A Century of Divine Legacy</h2>
                <p>The definitive journey of Samastha Kerala Jamiyyathul Ulama (1926 - 2026)</p>
            </div>

            <div className="timeline-trail">
                <div className="timeline-line"></div>

                {milestones.map((item, index) => (
                    <motion.div
                        key={item.year}
                        className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                    >
                        <div className="timeline-dot-container">
                            <div className="timeline-dot">
                                {item.icon}
                            </div>
                        </div>

                        <div className="luxury-card timeline-card">
                            <div className="year-badge serif">{item.year}</div>
                            <h3 className="serif">{item.title}</h3>
                            <p className="timeline-desc">{item.description}</p>
                            <div className="timeline-footer">
                                <MapPin size={16} />
                                <span className="timeline-loc">{item.location}</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}

export default Timeline
