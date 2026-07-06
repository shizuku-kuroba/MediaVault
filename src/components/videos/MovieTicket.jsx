import React from 'react';
import './MovieTicket.css';
import { Star, Clock, CalendarDays } from 'lucide-react';

const MovieTicket = ({ title, poster, date, rating, genre, runtime, notes }) => {
  return (
    <div className="movie-ticket">
      {/* 票券左側：海報 */}
      <div className="ticket-poster">
        <img src={poster || 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=400&auto=format&fit=crop'} alt={title} />
        <div className="ticket-poster-overlay"></div>
      </div>
      
      {/* 撕線（虛線打孔處） */}
      <div className="ticket-perforation"></div>
      
      {/* 票券右側：資訊 */}
      <div className="ticket-info">
        <div className="ticket-header">
          <span className="ticket-genre">{genre || 'CINEMA'}</span>
          <span className="ticket-admit">ADMIT ONE</span>
        </div>
        
        <h3 className="ticket-title">{title || '未知電影'}</h3>
        
        <div className="ticket-meta">
          <div className="meta-item">
            <CalendarDays size={14} />
            <span>{date || '2024.10.15'}</span>
          </div>
          <div className="meta-item">
            <Clock size={14} />
            <span>{runtime || '120 min'}</span>
          </div>
          <div className="meta-item rating-stars">
            <Star size={14} fill="currentColor" />
            <span>{rating || '4.5'}</span>
          </div>
        </div>

        {notes && (
          <div className="ticket-notes">
            "{notes}"
          </div>
        )}
        
        <div className="ticket-barcode">
          {/* 模擬條碼 */}
          <div className="barcode-lines"></div>
          <span className="barcode-number">MV-{Math.floor(Math.random() * 1000000)}</span>
        </div>
      </div>
    </div>
  );
};

export default MovieTicket;
