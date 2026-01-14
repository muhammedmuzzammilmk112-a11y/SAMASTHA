import React from 'react'
import { MapPin, Clock, Calendar, Bell } from 'lucide-react'
import './ExpoDashboard.css'

const ExpoDashboard = () => {
    return (
        <div className="expo-dashboard">
            <div className="section-header">
                <h2 className="serif white-text">Global Expo 2026</h2>
                <p className="gold-text">Kuniya, Kasaragod | Jan 30 - Feb 08</p>
            </div>

            <div className="dashboard-grid">
                {/* Interactive Map Visual */}
                <div className="map-portal luxury-card">
                    <div className="map-glow"></div>
                    <div className="map-placeholder">
                        <MapPin size={64} color="#D4AF37" className="map-icon-pulse" />
                        <div className="map-info">
                            <h4 className="serif">Expo Venue: Kuniya</h4>
                            <p>Special Heritage Zone & Cultural Pavilion</p>
                        </div>
                    </div>
                    <div className="real-time-alerts">
                        <div className="alert-badge">
                            <Bell size={20} /> LIVE: Padayathra arriving in 2 hours
                        </div>
                    </div>
                </div>

                {/* Schedule & Registration */}
                <div className="expo-sidebar">
                    <div className="schedule-card luxury-card">
                        <h3 className="serif"><Calendar size={22} color="#D4AF37" /> Event Schedule</h3>
                        <div className="schedule-list">
                            <div className="schedule-item">
                                <Clock size={18} />
                                <div>
                                    <strong>Inaugural Summit</strong>
                                    <span>Jan 30, 10:00 AM</span>
                                </div>
                            </div>
                            <div className="schedule-item">
                                <Clock size={18} />
                                <div>
                                    <strong>Theological Seminary</strong>
                                    <span>Feb 02, 02:00 PM</span>
                                </div>
                            </div>
                            <div className="schedule-item">
                                <Clock size={18} />
                                <div>
                                    <strong>International Grand Summit</strong>
                                    <span>Feb 08, 04:00 PM</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="registration-status luxury-card">
                        <h3 className="serif">Attendance Status</h3>
                        <div className="stats-row">
                            <div className="stat">
                                <span className="stat-val">45K+</span>
                                <span className="stat-lab">Registered</span>
                            </div>
                            <div className="stat">
                                <span className="stat-val">12</span>
                                <span className="stat-lab">Countries</span>
                            </div>
                            <div className="stat">
                                <span className="stat-val">500</span>
                                <span className="stat-lab">Volunteers</span>
                            </div>
                        </div>
                        <button className="btn-gold w-full mt-4">Register for Expo</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ExpoDashboard
