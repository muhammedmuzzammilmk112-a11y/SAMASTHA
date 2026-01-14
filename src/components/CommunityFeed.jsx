import React from 'react'
import { Heart, Share2, Upload, MessageCircle } from 'lucide-react'
import './CommunityFeed.css'

const CommunityFeed = () => {
    const updates = [
        { title: 'Media Caravan Enters Malabar', date: 'Jan 12, 2026', type: 'News' },
        { title: 'Padayathra: 500+ Scholars Join', date: 'Jan 10, 2026', type: 'Update' },
        { title: 'International Guest List Finalized', date: 'Jan 08, 2026', type: 'News' },
        { title: 'Global Expo Venue Setup Nears Completion', date: 'Jan 05, 2026', type: 'Special' },
    ]

    const stories = [
        {
            name: 'Dr. Faisal K.',
            memory: 'My grandfather was at the historic 1926 foundation meet. It is a spiritual honor for our family to witness the 100th anniversary in our lifetime.',
            avatar: 'https://i.pravatar.cc/100?img=11'
        },
        {
            name: 'Ahmed Rashid',
            memory: 'The Kuniya expo site looks truly majestic. The blend of tradition and modern technology is exactly what the new generation needs.',
            avatar: 'https://i.pravatar.cc/100?img=33'
        }
    ]

    return (
        <div className="community-section">
            <div className="section-header">
                <h2 className="serif">Community Connections</h2>
                <p>Live updates and shared memories from the global Samastha family.</p>
            </div>

            <div className="community-grid">
                {/* Live News Feed */}
                <div className="news-feed luxury-card">
                    <h3 className="serif mb-4">Centenary Bulletin</h3>
                    <div className="update-list">
                        {updates.map((up, i) => (
                            <div key={i} className="update-item">
                                <span className="type-tag">{up.type}</span>
                                <div className="update-info">
                                    <h4>{up.title}</h4>
                                    <p>{up.date}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Member Stories */}
                <div className="member-stories">
                    <div className="flex-between mb-4">
                        <h3 className="serif">Legacy Stories</h3>
                        <button className="btn-upload">
                            <Upload size={18} /> Share Your Memory
                        </button>
                    </div>

                    <div className="stories-list">
                        {stories.map((story, i) => (
                            <div key={i} className="story-card">
                                <div className="story-header">
                                    <img src={story.avatar} alt={story.name} className="avatar" />
                                    <div className="story-info">
                                        <strong>{story.name}</strong>
                                        <div className="story-actions">
                                            <div className="action-item"><Heart size={16} /> 124</div>
                                            <div className="action-item"><MessageCircle size={16} /> 12</div>
                                            <div className="action-item"><Share2 size={16} /> Share</div>
                                        </div>
                                    </div>
                                </div>
                                <p className="story-text">"{story.memory}"</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CommunityFeed
