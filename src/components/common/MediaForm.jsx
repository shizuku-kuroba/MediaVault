import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Book, Disc3, Clapperboard, Loader2 } from 'lucide-react';
import { useUIStore } from '../../stores/useUIStore';
import { useMediaStore } from '../../stores/useMediaStore';
import TagInput from './TagInput';
import './MediaForm.css';

const TABS = [
  { id: 'book', label: '書籍', icon: Book },
  { id: 'music', label: '音樂', icon: Disc3 },
  { id: 'movie', label: '影視', icon: Clapperboard },
];

const MediaForm = () => {
  const { isAddModalOpen, closeAddModal, defaultAddType } = useUIStore();
  const { addItem, items } = useMediaStore();
  
  const [activeTab, setActiveTab] = useState(defaultAddType);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  
  // Form State
  const [formData, setFormData] = useState({
    title: '',
    creator: '', // author/artist/director
    cover: '',
    rating: 0,
    status: 'want', // want, doing, done
    notes: '',
    genre: [],
    date: new Date().toISOString().split('T')[0]
  });

  // Handle opening modal and setting default tab
  React.useEffect(() => {
    if (isAddModalOpen) {
      setActiveTab(defaultAddType);
      // Reset form
      setFormData({
        title: '', creator: '', cover: '', rating: 0, status: 'want', notes: '', genre: [], date: new Date().toISOString().split('T')[0]
      });
      setSearchResults([]);
      setSearchQuery('');
    }
  }, [isAddModalOpen, defaultAddType]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const activeTabItems = items.filter(i => i.type === activeTab);
  const allTabTags = Array.from(new Set(activeTabItems.flatMap(i => i.genre || [])));
  const defaultTabTags = activeTab === 'book' ? ['文學', '小說', '科幻', '心理學', '自我成長'] : 
                         activeTab === 'music' ? ['Pop', 'Rock', 'Jazz', 'Classical', 'Hip Hop'] : 
                         ['劇情', '科幻', '動作', '喜劇', '恐怖'];
  const tagSuggestions = allTabTags.length > 0 ? Array.from(new Set([...allTabTags, ...defaultTabTags])) : defaultTabTags;

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    setIsSearching(true);
    // Simulate API search
    setTimeout(() => {
      let results = [];
      if (activeTab === 'book') {
        results = [
          { title: '搜尋測試: ' + searchQuery, creator: '測試作者', cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=200&q=80', genre: ['文學'] }
        ];
      } else if (activeTab === 'music') {
        results = [
          { title: '搜尋測試: ' + searchQuery, creator: '測試歌手', cover: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=200&q=80', genre: ['Pop'] }
        ];
      } else {
        results = [
          { title: '搜尋測試: ' + searchQuery, creator: '測試導演', cover: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=200&q=80', genre: ['電影'] }
        ];
      }
      setSearchResults(results);
      setIsSearching(false);
    }, 1000);
  };

  const applySearchResult = (item) => {
    setFormData(prev => ({
      ...prev,
      title: item.title,
      creator: item.creator,
      cover: item.cover,
      genre: item.genre
    }));
    setSearchResults([]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title) {
      alert("請至少輸入標題");
      return;
    }

    const newItem = {
      type: activeTab,
      title: formData.title,
      [activeTab === 'book' ? 'author' : activeTab === 'music' ? 'artist' : 'director']: formData.creator,
      cover: formData.cover || 'https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?q=80&w=400',
      rating: Number(formData.rating),
      status: formData.status,
      notes: formData.notes,
      genre: formData.genre,
      date: formData.date,
      // Default some colors based on type
      color: activeTab === 'book' ? '#2D6A4F' : undefined,
      vinylColor: activeTab === 'music' ? '#1a1a2e' : undefined
    };

    addItem(newItem);
    closeAddModal();
  };

  return (
    <AnimatePresence>
      {isAddModalOpen && (
        <motion.div 
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeAddModal}
        >
          <motion.div 
            className="media-form-modal"
            initial={{ scale: 0.9, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 20, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="form-header">
              <h2>新增收藏</h2>
              <button className="btn-icon" onClick={closeAddModal}><X size={20} /></button>
            </div>

            <div className="type-tabs">
              {TABS.map(tab => (
                <button
                  key={tab.id}
                  className={`type-tab ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <tab.icon size={16} />
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="form-body">
              {/* Search Section */}
              <div className="search-section">
                <form onSubmit={handleSearch} className="search-box">
                  <input 
                    type="text" 
                    placeholder={`搜尋${TABS.find(t=>t.id===activeTab).label} (示範中, 將擴充 API)`} 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <button type="submit" disabled={isSearching}>
                    {isSearching ? <Loader2 size={18} className="spin" /> : <Search size={18} />}
                  </button>
                </form>

                {searchResults.length > 0 && (
                  <div className="search-results glass">
                    {searchResults.map((res, i) => (
                      <div key={i} className="search-result-item" onClick={() => applySearchResult(res)}>
                        <img src={res.cover} alt="cover" />
                        <div>
                          <strong>{res.title}</strong>
                          <span>{res.creator}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="divider-text"><span>或手動輸入</span></div>

              {/* Manual Entry Form */}
              <form id="media-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>標題 *</label>
                    <input name="title" className="form-input" value={formData.title} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label>{activeTab === 'book' ? '作者' : activeTab === 'music' ? '歌手' : '導演/製作'}</label>
                    <input name="creator" className="form-input" value={formData.creator} onChange={handleChange} />
                  </div>
                </div>

                <div className="form-group">
                  <label>封面圖片網址</label>
                  <input name="cover" className="form-input" value={formData.cover} onChange={handleChange} placeholder="https://..." />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>狀態</label>
                    <select name="status" className="form-select" value={formData.status} onChange={handleChange}>
                      <option value="want">{activeTab === 'book' ? '想讀' : activeTab === 'music' ? '想聽' : '想看'}</option>
                      <option value="doing">{activeTab === 'book' ? '閱讀中' : activeTab === 'music' ? '聆聽中' : '觀看中'}</option>
                      <option value="done">{activeTab === 'book' ? '已讀完' : activeTab === 'music' ? '已聽過' : '已看完'}</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>評分 (0-5)</label>
                    <input name="rating" type="number" step="0.5" min="0" max="5" className="form-input" value={formData.rating} onChange={handleChange} />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>類型/標籤</label>
                    <TagInput 
                      tags={formData.genre} 
                      onChange={(newTags) => setFormData({...formData, genre: newTags})} 
                      suggestions={tagSuggestions}
                      placeholder="輸入標籤 (逗號分隔)"
                    />
                  </div>
                  <div className="form-group">
                    <label>日期</label>
                    <input name="date" type="date" className="form-input" value={formData.date} onChange={handleChange} />
                  </div>
                </div>

                <div className="form-group">
                  <label>心得筆記</label>
                  <textarea name="notes" className="form-textarea" value={formData.notes} onChange={handleChange} rows="3" placeholder="寫下你的想法..." />
                </div>
              </form>
            </div>

            <div className="form-footer">
              <button className="btn btn-secondary" onClick={closeAddModal}>取消</button>
              <button type="submit" form="media-form" className="btn btn-primary">儲存收藏</button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MediaForm;
