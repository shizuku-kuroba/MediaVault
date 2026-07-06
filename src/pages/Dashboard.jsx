import React from 'react';
import { motion } from 'framer-motion';
import { useMediaStore } from '../stores/useMediaStore';
import './Dashboard.css';
import { Clock, Book, Disc3, Film } from 'lucide-react';

const Dashboard = () => {
  const { items = [] } = useMediaStore();
  
  const books = items.filter(i => i.type === 'book');
  const music = items.filter(i => i.type === 'music');
  const movies = items.filter(i => i.type === 'movie');

  const stats = [
    { label: 'Books read', value: books.length, color: 'var(--color-books)', icon: Book },
    { label: 'Albums played', value: music.length, color: 'var(--color-music)', icon: Disc3 },
    { label: 'Movies watched', value: movies.length, color: 'var(--color-movies)', icon: Film },
  ];

  // Demo currently reading
  const currentlyReading = books[0] || { title: "The Silent Hours", author: "Mystery", cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=200" };

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <h1 className="welcome-title">Happy reading,<br/><i>Harvey</i></h1>
        <p className="welcome-subtitle">Welcome back to your personal sanctuary.</p>
      </header>

      <div className="dashboard-grid">
        {/* Main Content Area */}
        <div className="dashboard-main">
          
          <section className="dashboard-section">
            <h2 className="section-heading">Currently Reading</h2>
            <div className="current-reading-card glass">
              <div className="book-open-display">
                <img src={currentlyReading.cover} alt="Cover" className="book-cover-left" />
                <div className="book-page-right">
                  <h3>Chapter 1</h3>
                  <p>The night was dark and full of terrors, but inside the library, it was warm and smelled of old parchment...</p>
                </div>
              </div>
              <div className="current-reading-info">
                <h3>{currentlyReading.title}</h3>
                <p className="author-text">{currentlyReading.author}</p>
                <div className="progress-bar-container">
                  <div className="progress-bar" style={{ width: '45%', backgroundColor: 'var(--accent-primary)' }}></div>
                </div>
                <p className="progress-text">154 / 300 pages</p>
                <button className="btn btn-primary" style={{ marginTop: '12px' }}>Continue Reading ↗</button>
              </div>
            </div>
          </section>

          <section className="dashboard-section">
            <h2 className="section-heading">My Manuscripts & Goals</h2>
            <div className="stats-grid">
              {stats.map((stat, i) => (
                <div key={i} className="stat-card glass">
                  <div className="stat-icon-wrapper" style={{ color: stat.color, backgroundColor: `color-mix(in srgb, ${stat.color} 15%, transparent)` }}>
                    <stat.icon size={20} />
                  </div>
                  <div className="stat-info">
                    <span className="stat-value" style={{ color: stat.color }}>{stat.value}</span>
                    <span className="stat-label">{stat.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Sidebar Area */}
        <div className="dashboard-sidebar">
          <section className="dashboard-section">
            <h2 className="section-heading">Schedule Reading</h2>
            <div className="schedule-calendar glass">
              <div className="calendar-days">
                <div className="day"><span>Sun</span><p>11</p></div>
                <div className="day"><span>Mon</span><p>12</p></div>
                <div className="day active"><span>Tue</span><p>13</p></div>
                <div className="day"><span>Wed</span><p>14</p></div>
                <div className="day"><span>Thu</span><p>15</p></div>
              </div>
            </div>
          </section>

          <section className="dashboard-section">
            <h2 className="section-heading">Recent Activities</h2>
            <div className="activity-list glass">
              {[...books.slice(0,1), ...music.slice(0,1), ...movies.slice(0,1)].map((item, i) => (
                <div key={i} className="activity-item">
                  <img src={item.cover} alt={item.title} />
                  <div className="activity-details">
                    <h4>{item.title}</h4>
                    <p>{item.author || item.artist || item.director}</p>
                    <span className="activity-time"><Clock size={12} /> {item.date || 'Today'}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
