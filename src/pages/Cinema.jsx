import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Star, Film, Tv, Sparkles, CalendarDays, Clock } from 'lucide-react';
import { useUIStore } from '../stores/useUIStore';
import './Cinema.css';

const DEMO_VIDEOS = [
  { id: 'v1', type: 'movie', title: '乘天空之城', director: '宮崎駿', cover: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&q=80', rating: 5, year: 1986, genre: '動畫', date: '2024-07-03', notes: '百看不厭的經典。', runtime: '124 min' },
  { id: 'v2', type: 'anime', title: '進擊的巨人', director: '諫山創', cover: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&q=80', rating: 4.5, year: 2013, genre: '動漫', date: '2024-06-28', notes: '人類與巨人的史詩。', runtime: '全 87 集' },
  { id: 'v3', type: 'movie', title: '乘接近黎明的地方', director: 'Richard Linklater', cover: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&q=80', rating: 4.5, year: 1995, genre: '愛情', date: '2024-06-20', notes: '', runtime: '101 min' },
  { id: 'v4', type: 'drama', title: '後翼棄兵', director: 'Scott Frank', cover: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=400&q=80', rating: 5, year: 2020, genre: '劇情', date: '2024-06-15', notes: '天才棋手的故事。', runtime: '全 7 集' },
  { id: 'v5', type: 'movie', title: '乘 Interstellar', director: 'Christopher Nolan', cover: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&q=80', rating: 5, year: 2014, genre: '科幻', date: '2024-06-10', notes: '時間與愛的科幻巨作。', runtime: '169 min' },
  { id: 'v6', type: 'anime', title: '鬼滅之刃', director: '吾峠呼世晴', cover: 'https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?w=400&q=80', rating: 4, year: 2019, genre: '動漫', date: '2024-05-28', notes: '', runtime: '全 44 集' },
];

const TYPE_FILTERS = [
  { key: 'all', label: '全部', icon: Sparkles },
  { key: 'movie', label: '電影', icon: Film },
  { key: 'anime', label: '動漫', icon: Sparkles },
  { key: 'drama', label: '戲劇', icon: Tv },
];

const Cinema = () => {
  const { openAddModal } = useUIStore();
  const [filter, setFilter] = useState('all');
  const [viewMode, setViewMode] = useState('poster'); // 'poster' or 'ticket'
  const [selectedVideo, setSelectedVideo] = useState(null);

  const filtered = filter === 'all' ? DEMO_VIDEOS : DEMO_VIDEOS.filter(v => v.type === filter);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} size={14} fill={i < Math.floor(rating) ? '#FBBF24' : 'none'} color={i < Math.floor(rating) ? '#FBBF24' : '#5E5E7A'} />
    ));
  };

  return (
    <div className="cinema-page">
      <div className="page-header">
        <h1 className="section-title">🎬 影視廳</h1>
        <div className="header-actions">
          <div className="view-toggle glass">
            <button className={`toggle-btn ${viewMode === 'poster' ? 'active' : ''}`} onClick={() => setViewMode('poster')}>海報牆</button>
            <button className={`toggle-btn ${viewMode === 'ticket' ? 'active' : ''}`} onClick={() => setViewMode('ticket')}>票券</button>
          </div>
          <button className="btn btn-primary" onClick={() => openAddModal('movie')}><Plus size={18} /> 新增</button>
        </div>
      </div>

      {/* Filters */}
      <div className="filter-bar">
        {TYPE_FILTERS.map((f) => (
          <button
            key={f.key}
            className={`filter-chip ${filter === f.key ? 'active' : ''}`}
            onClick={() => setFilter(f.key)}
          >
            <f.icon size={16} />
            {f.label}
          </button>
        ))}
      </div>

      {/* Poster Wall View */}
      {viewMode === 'poster' && (
        <motion.div className="poster-wall" layout>
          {filtered.map((video, i) => (
            <motion.div
              key={video.id}
              className="poster-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -8, scale: 1.03 }}
              onClick={() => setSelectedVideo(video)}
              layout
            >
              <div className="poster-image">
                <img src={video.cover} alt={video.title} />
                <div className="poster-glow" style={{ '--glow-color': video.type === 'anime' ? '#38BDF8' : video.type === 'drama' ? '#FBBF24' : '#F87171' }}></div>
                <div className="poster-overlay">
                  <div className="poster-rating">
                    <Star size={14} fill="#FBBF24" color="#FBBF24" />
                    <span>{video.rating}</span>
                  </div>
                </div>
              </div>
              <div className="poster-info">
                <h3>{video.title}</h3>
                <p>{video.director} · {video.year}</p>
              </div>
              <span className={`poster-type-badge ${video.type}`}>{video.genre}</span>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Ticket View */}
      {viewMode === 'ticket' && (
        <motion.div className="ticket-wall" layout>
          {filtered.map((video, i) => (
            <motion.div
              key={video.id}
              className="movie-ticket"
              initial={{ opacity: 0, x: -20, rotate: -3 }}
              animate={{ opacity: 1, x: 0, rotate: (i % 2 === 0 ? 1 : -1) }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ scale: 1.03, rotate: 0, zIndex: 10 }}
              onClick={() => setSelectedVideo(video)}
              style={{ cursor: 'pointer' }}
            >
              <div className="ticket-left">
                <img src={video.cover} alt={video.title} />
              </div>
              <div className="ticket-perforation">
                <div className="perf-hole top"></div>
                <div className="perf-dots"></div>
                <div className="perf-hole bottom"></div>
              </div>
              <div className="ticket-right">
                <div className="ticket-header-row">
                  <span className="ticket-genre-tag">{video.genre}</span>
                  <span className="ticket-admit">ADMIT ONE</span>
                </div>
                <h3 className="ticket-title">{video.title}</h3>
                <div className="ticket-meta-row">
                  <span><CalendarDays size={12} /> {video.date}</span>
                  <span><Clock size={12} /> {video.runtime}</span>
                  <span className="ticket-rating-num"><Star size={12} fill="#D83B3B" color="#D83B3B" /> {video.rating}</span>
                </div>
                {video.notes && <p className="ticket-note">"{video.notes}"</p>}
                <div className="ticket-barcode">
                  <div className="barcode-stripes"></div>
                  <span>MV-{video.id.replace('v','').padStart(6, '0')}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedVideo(null)}>
            <motion.div className="video-detail-modal" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setSelectedVideo(null)}><X size={20} /></button>
              <div className="video-detail-layout">
                <div className="video-detail-cover"><img src={selectedVideo.cover} alt={selectedVideo.title} /></div>
                <div className="video-detail-info">
                  <h2>{selectedVideo.title}</h2>
                  <p className="video-director">{selectedVideo.director} · {selectedVideo.year}</p>
                  <div className="video-meta-tags">
                    <span className={`tag ${selectedVideo.type === 'movie' ? 'movies' : selectedVideo.type}`}>{selectedVideo.genre}</span>
                    <span className="tag">{selectedVideo.runtime}</span>
                  </div>
                  <div className="detail-rating">{renderStars(selectedVideo.rating)} <span>{selectedVideo.rating}</span></div>
                  {selectedVideo.notes && (
                    <div className="detail-notes"><Film size={16} /><p>{selectedVideo.notes}</p></div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Cinema;
