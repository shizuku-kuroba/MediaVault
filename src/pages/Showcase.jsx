import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Image as ImageIcon, Ticket, Type, Lock, Unlock, Trash2, X } from 'lucide-react';
import { useMediaStore } from '../stores/useMediaStore';
import './Showcase.css';

const TEMPLATES = [
  { id: 'whiteboard', name: '白板', bg: '#FDFBF7' },
  { id: 'corkboard', name: '軟木塞', bg: '#E6D5B8' },
  { id: 'mint', name: '薄荷', bg: '#EAF4F0' },
  { id: 'lavender', name: '薰衣草', bg: '#F4EAF4' },
];

const Showcase = () => {
  const { showcasePins, addPin, removePin } = useMediaStore();
  const [isEditMode, setIsEditMode] = useState(true);
  const [selectedTemplate, setSelectedTemplate] = useState('minimal');
  const [showAddMenu, setShowAddMenu] = useState(false);
  
  // Modal states
  const [imageModal, setImageModal] = useState(false);
  const [noteModal, setNoteModal] = useState(false);
  const [imageUrl, setImageUrl] = useState('https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?q=80&w=400');
  const [noteText, setNoteText] = useState('今年要看完 50 本書！');

  const currentBg = TEMPLATES.find(t => t.id === selectedTemplate)?.bg || TEMPLATES[0].bg;

  const handleAddImage = () => {
    if (imageUrl.trim()) {
      addPin({
        type: 'image',
        content: imageUrl.trim(),
        x: 60 + Math.random() * 300,
        y: 40 + Math.random() * 200,
        rotation: (Math.random() - 0.5) * 16,
      });
    }
    setImageModal(false);
    setShowAddMenu(false);
  };

  const handleAddTicket = () => {
    addPin({
      type: 'ticket',
      content: {
        title: '你的名字',
        date: '2024.08.26',
        rating: 5,
        genre: '動畫',
        notes: '每個瞬間都是奇蹟。',
      },
      x: 100 + Math.random() * 200,
      y: 80 + Math.random() * 150,
      rotation: (Math.random() - 0.5) * 8,
    });
    setShowAddMenu(false);
  };

  const handleAddNote = () => {
    if (noteText.trim()) {
      addPin({
        type: 'note',
        content: noteText.trim(),
        x: 150 + Math.random() * 200,
        y: 60 + Math.random() * 200,
        rotation: (Math.random() - 0.5) * 12,
        color: ['#FDF2C8', '#FAD9D5', '#D5E8FA', '#D5FAD9', '#E6D5FA'][Math.floor(Math.random() * 5)],
      });
    }
    setNoteModal(false);
    setShowAddMenu(false);
  };

  return (
    <div className="showcase-page">
      <div className="showcase-header">
        <div>
          <h1 className="section-title">🏛️ 展示牆</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>自由釘選、拖拽、排版你的展示牆</p>
        </div>

        <div className="showcase-controls">
          {isEditMode && (
            <div className="template-picker glass">
              {TEMPLATES.map(t => (
                <button
                  key={t.id}
                  className={`template-swatch ${selectedTemplate === t.id ? 'active' : ''}`}
                  style={{ background: t.bg }}
                  onClick={() => setSelectedTemplate(t.id)}
                  title={t.name}
                />
              ))}
            </div>
          )}

          <button
            className={`btn ${isEditMode ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setIsEditMode(!isEditMode)}
          >
            {isEditMode ? <Unlock size={16} /> : <Lock size={16} />}
            {isEditMode ? '編輯中' : '已鎖定'}
          </button>

          {isEditMode && (
            <div className="add-menu-container">
              <button className="btn btn-primary" onClick={() => setShowAddMenu(!showAddMenu)}>
                <Plus size={18} /> 釘選
              </button>
              <AnimatePresence>
                {showAddMenu && (
                  <motion.div
                    className="add-dropdown glass"
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  >
                    <button onClick={() => { setImageModal(true); setShowAddMenu(false); }}><ImageIcon size={18} /> 貼照片</button>
                    <button onClick={handleAddTicket}><Ticket size={18} /> 電影票</button>
                    <button onClick={() => { setNoteModal(true); setShowAddMenu(false); }}><Type size={18} /> 便利貼</button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>

      {/* Board */}
      <div className="showcase-board" style={{ background: currentBg }}>
        <div className="board-dots"></div>

        {showcasePins.length === 0 && (
          <div className="empty-board">
            <div className="empty-icon">📌</div>
            <p>點擊「釘選」按鈕，把你的回憶釘上牆吧！</p>
            <p className="empty-hint">支援照片、電影票、便利貼，可自由拖拽排版</p>
          </div>
        )}

        {showcasePins.map((pin) => (
          <motion.div
            key={pin.id}
            className="pin-item"
            drag={isEditMode}
            dragMomentum={false}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{
              x: pin.x,
              y: pin.y,
              rotate: pin.rotation || 0,
              cursor: isEditMode ? 'grab' : 'default',
            }}
            whileDrag={{ scale: 1.06, rotate: 0, zIndex: 100, cursor: 'grabbing' }}
            whileHover={{ zIndex: 50 }}
          >
            <div className="pushpin">📌</div>

            {isEditMode && (
              <button className="delete-btn" onClick={() => removePin(pin.id)}>
                <Trash2 size={14} />
              </button>
            )}

            {pin.type === 'image' && (
              <div className="pin-polaroid">
                <img src={pin.content} alt="pinned" draggable={false} />
              </div>
            )}

            {pin.type === 'ticket' && (
              <div className="pin-mini-ticket">
                <div className="mini-ticket-left"></div>
                <div className="mini-ticket-perf"></div>
                <div className="mini-ticket-body">
                  <span className="mini-genre">{pin.content.genre}</span>
                  <h4>{pin.content.title}</h4>
                  <span className="mini-date">{pin.content.date}</span>
                  {pin.content.notes && <p className="mini-note">"{pin.content.notes}"</p>}
                  <div className="mini-barcode"></div>
                </div>
              </div>
            )}

            {pin.type === 'note' && (
              <div className="pin-sticky-note" style={{ '--note-color': pin.color }}>
                <p>{pin.content}</p>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Image Modal */}
      <AnimatePresence>
        {imageModal && (
          <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setImageModal(false)}>
            <motion.div className="modal" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} onClick={e => e.stopPropagation()}>
              <div className="modal-header">
                <span>📷 貼一張照片</span>
                <button className="btn-icon" onClick={() => setImageModal(false)}><X size={18} /></button>
              </div>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">圖片網址</label>
                  <input className="form-input" value={imageUrl} onChange={e => setImageUrl(e.target.value)} placeholder="https://..." />
                </div>
                {imageUrl && (
                  <div style={{ borderRadius: 8, overflow: 'hidden', maxHeight: 200 }}>
                    <img src={imageUrl} alt="preview" style={{ width: '100%', objectFit: 'cover' }} />
                  </div>
                )}
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setImageModal(false)}>取消</button>
                <button className="btn btn-primary" onClick={handleAddImage}>釘上去</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Note Modal */}
      <AnimatePresence>
        {noteModal && (
          <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setNoteModal(false)}>
            <motion.div className="modal" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} onClick={e => e.stopPropagation()}>
              <div className="modal-header">
                <span>🗒️ 寫張便利貼</span>
                <button className="btn-icon" onClick={() => setNoteModal(false)}><X size={18} /></button>
              </div>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">內容</label>
                  <textarea className="form-textarea" value={noteText} onChange={e => setNoteText(e.target.value)} placeholder="寫下你的想法..." rows={4} />
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setNoteModal(false)}>取消</button>
                <button className="btn btn-primary" onClick={handleAddNote}>釘上去</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Showcase;
