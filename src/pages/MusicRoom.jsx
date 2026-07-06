import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Star, Music, ExternalLink } from 'lucide-react';
import { useUIStore } from '../stores/useUIStore';
import './MusicRoom.css';

const DEMO_ALBUMS = [
  { id: 'm1', title: 'OK Computer', artist: 'Radiohead', cover: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&q=80', rating: 5, year: 1997, genre: 'Alternative' },
  { id: 'm2', title: 'ANTI', artist: 'Rihanna', cover: 'https://images.unsplash.com/photo-1493225457124-a1a2a5f5f4a7?w=400&q=80', rating: 4.5, year: 2016, genre: 'R&B' },
  { id: 'm3', title: 'Blonde', artist: 'Frank Ocean', cover: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400&q=80', rating: 5, year: 2016, genre: 'R&B' },
  { id: 'm4', title: 'Abbey Road', artist: 'The Beatles', cover: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&q=80', rating: 5, year: 1969, genre: 'Rock' },
  { id: 'm5', title: 'After Hours', artist: 'The Weeknd', cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&q=80', rating: 4, year: 2020, genre: 'Synth-Pop' },
  { id: 'm6', title: 'Discovery', artist: 'Daft Punk', cover: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&q=80', rating: 4.5, year: 2001, genre: 'Electronic' },
];

const MusicRoom = () => {
  const { openAddModal } = useUIStore();
  const [pulledId, setPulledId] = useState(null);
  const [selectedAlbum, setSelectedAlbum] = useState(null);

  const handleAlbumClick = (album) => {
    if (pulledId === album.id) {
      setSelectedAlbum(album); // Open modal on second click
    } else {
      setPulledId(album.id);
    }
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} size={16} fill={i < Math.floor(rating) ? '#FBBF24' : 'none'} color={i < Math.floor(rating) ? '#FBBF24' : 'var(--text-muted)'} />
    ));
  };

  return (
    <div className="music-page">
      <div className="page-header">
        <h1 className="section-title">音樂室</h1>
        <button className="btn btn-primary" onClick={() => openAddModal('music')}><Plus size={18} /> 新增專輯</button>
      </div>

      <div className="record-shelf">
        {DEMO_ALBUMS.map((album) => (
          <div 
            key={album.id} 
            className={`album-card ${pulledId === album.id ? 'pulled' : ''}`}
            onClick={() => handleAlbumClick(album)}
          >
            <div className="vinyl-record">
              <div className="vinyl-label" style={{ backgroundImage: `url(${album.cover})` }}>
                <div className="vinyl-hole"></div>
              </div>
            </div>
            <div className="album-sleeve" style={{ backgroundImage: `url(${album.cover})` }}></div>
            <div className="album-info">
              <h3>{album.title}</h3>
              <p>{album.artist}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedAlbum && (
          <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedAlbum(null)}>
            <motion.div className="album-detail-modal" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} onClick={(e) => e.stopPropagation()}>
              <button className="btn-icon modal-close" onClick={() => setSelectedAlbum(null)}><X size={20} /></button>
              
              <img className="album-detail-cover" src={selectedAlbum.cover} alt={selectedAlbum.title} />
              
              <div className="album-detail-info">
                <h2>{selectedAlbum.title}</h2>
                <p className="album-artist">{selectedAlbum.artist}</p>
                
                <div className="album-meta">
                  <span className="tag music">{selectedAlbum.genre}</span>
                  <span className="tag">{selectedAlbum.year}</span>
                </div>
                
                <div className="rating">
                  {renderStars(selectedAlbum.rating)}
                </div>

                {selectedAlbum.notes && (
                  <div className="detail-notes">
                    <p>{selectedAlbum.notes}</p>
                  </div>
                )}

                <button className="btn btn-secondary" style={{ marginTop: '24px' }}>
                  <ExternalLink size={16} /> 在 Apple Music 聆聽
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MusicRoom;
