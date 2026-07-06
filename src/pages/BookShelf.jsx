import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Star, BookOpen, Calendar, ChevronDown, ChevronUp, FileText, Clock, Edit2, Check, CheckCircle2 } from 'lucide-react';
import { useUIStore } from '../stores/useUIStore';
import { useMediaStore } from '../stores/useMediaStore';
import TagInput from '../components/common/TagInput';
import './BookShelf.css';

const DEMO_BOOKS = [
  {
    id: 'b1', title: '挪威的森林', author: '村上春樹',
    cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=80',
    color: '#2D6A4F', rating: 4.5, status: 'done', pages: 384, pagesRead: 384,
    genre: ['純文學', '日本小說'],
    synopsis: '一九六○年代末期的東京，大學生渡邊徹在機場偶然聽到一首「挪威的森林」，往事如潮水湧來。故事交織著愛、死亡、與成長的迷惘，是村上春樹最廣為人知的代表作。',
    sessions: [
      { date: '2024-02-10', range: '第1～5章', note: '被渡邊的孤獨感深深吸引，讀來有種莫名的共鳴。' },
      { date: '2024-02-13', range: '第6～9章', note: '' },
      { date: '2024-02-15', range: '第10～12章（完）', note: '結局讓人久久無法釋懷。直子的選擇是解脫，還是逃避？' },
    ],
    myNotes: '這本書最打動我的是對「失去」的描寫。每個人物都在以自己的方式與失落共處。',
  },
  {
    id: 'b2', title: '小王子', author: 'Saint-Exupéry',
    cover: 'https://images.unsplash.com/photo-1618666012174-83b441c0bc76?w=400&q=80',
    color: '#E9A842', rating: 5, status: 'done', pages: 96, pagesRead: 96,
    genre: ['寓言', '法語文學'],
    synopsis: '飛行員迫降沙漠，遇見來自小行星的小王子。透過他遊歷各星球的故事，道出對成人世界的觀察，以及對愛與責任最純粹的詮釋。',
    sessions: [{ date: '2023-12-24', range: '全書（一口氣讀完）', note: '聖誕夜一個人讀完，哭了兩次。' }],
    myNotes: '「真正重要的東西，用眼睛是看不見的。」這句話我會記一輩子。',
  },
  {
    id: 'b3', title: '人間失格', author: '太宰治',
    cover: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&q=80',
    color: '#85182A', rating: 4, status: 'done', pages: 176, pagesRead: 176,
    genre: ['純文學', '日本小說'],
    synopsis: '透過主人公葉藏的三本手記，描述一個在人群中裝作快樂、卻對「做人」感到無比恐懼的靈魂。太宰治以近乎殘忍的誠實解剖自我，留下昭和文學的傑作。',
    sessions: [
      { date: '2024-01-05', range: '第一手記', note: '' },
      { date: '2024-01-06', range: '第二、三手記（完）', note: '太壓抑了，但又無法停下來。' },
    ],
    myNotes: '',
  },
  {
    id: 'b4', title: '百年孤寂', author: 'García Márquez',
    cover: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&q=80',
    color: '#B08922', rating: 5, status: 'done', pages: 417, pagesRead: 417,
    genre: ['魔幻寫實', '拉丁美洲文學'],
    synopsis: '布恩迪亞家族七代人的故事，在虛構的馬康多小鎮展開。孤獨如同遺傳病，穿透了每一代人的命運。',
    sessions: [
      { date: '2023-09-01', range: '前100頁', note: '人名太多，特地畫了家譜對照。' },
      { date: '2023-09-10', range: '100～250頁', note: '' },
      { date: '2023-09-20', range: '250～417頁（完）', note: '最後一句話讓我愣了好幾分鐘。' },
    ],
    myNotes: '閱讀過程中畫了一張家族譜系圖，非常有幫助。建議所有人這樣做。',
  },
  {
    id: 'b5', title: '原子習慣', author: 'James Clear',
    cover: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=400&q=80',
    color: '#E76F51', rating: 4.5, status: 'done', pages: 320, pagesRead: 320,
    genre: ['自我成長', '心理學'],
    synopsis: '每天進步1%，一年後你會進步37倍。Clear以科學研究為基礎，提供四個建立好習慣的步驟，平易近人卻深刻有效。',
    sessions: [
      { date: '2024-03-20', range: '第一部分', note: '「習慣堆疊」概念立刻付諸實踐。' },
      { date: '2024-03-25', range: '全書（完）', note: '' },
    ],
    myNotes: '重點：身份認同先行。不要說「我想跑步」，而要說「我是一個跑步者」。',
  },
  {
    id: 'b6', title: '沙丘', author: 'Frank Herbert',
    cover: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=400&q=80',
    color: '#C68642', rating: 5, status: 'doing', pages: 896, pagesRead: 312,
    genre: ['科幻', '史詩'],
    synopsis: '遙遠未來，保羅·厄崔迪斯隨家族移居沙漠星球阿拉基斯，捲入帝國政治角力。沙丘是迄今最偉大的科幻史詩。',
    sessions: [
      { date: '2024-04-01', range: '卷一：阿拉基斯', note: '世界觀建構極為龐大，香料的設定很有創意。' },
      { date: '2024-04-15', range: '卷二進行中', note: '' },
    ],
    myNotes: '看電影前想先把書讀完，但篇幅真的很大，慢慢來。',
  },
  {
    id: 'b7', title: '1Q84', author: '村上春樹',
    cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&q=80',
    color: '#1B4332', rating: 4, status: 'doing', pages: 1152, pagesRead: 480,
    genre: ['當代文學', '日本小說'],
    synopsis: '1984年的東京，青豆與天吾，兩條平行的敘事線在不知不覺中交織。當現實世界出現兩個月亮，他們明白自己進入了1Q84年。',
    sessions: [
      { date: '2024-05-10', range: 'Book1 天吾篇', note: '' },
      { date: '2024-05-20', range: 'Book1 青豆篇', note: '青豆的性格讓我想到《挪威的森林》的綠。' },
    ],
    myNotes: '',
  },
  {
    id: 'b8', title: '被討厭的勇氣', author: '岸見一郎',
    cover: 'https://images.unsplash.com/photo-1588580000645-4562a6d2c839?w=400&q=80',
    color: '#4A90E2', rating: 4.5, status: 'want', pages: 296, pagesRead: 0,
    genre: ['心理學', '哲學'],
    synopsis: '以蘇格拉底式對話，引領讀者理解阿德勒心理學的核心——所有煩惱都是人際關係的煩惱，而人是可以改變的。',
    sessions: [],
    myNotes: '',
  },
];

const StarRating = ({ rating }) => (
  <div className="star-rating">
    {Array.from({ length: 5 }).map((_, i) => (
      <Star key={i} size={15}
        fill={i < Math.floor(rating) ? '#F59E0B' : 'none'}
        color={i < rating ? '#F59E0B' : '#D1C9BE'}
        style={{ marginRight: 2 }}
      />
    ))}
    <span className="rating-value">{rating.toFixed(1)}</span>
  </div>
);

const ReadingSession = ({ session }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="session-item">
      <div className="session-dot" />
      <div className="session-body">
        <div
          className="session-header"
          style={{ cursor: session.note ? 'pointer' : 'default' }}
          onClick={() => session.note && setOpen(o => !o)}
        >
          <div>
            <span className="session-date">{session.date}</span>
            <span className="session-range">{session.range}</span>
          </div>
          {session.note && (
            <button className="session-toggle">
              {open ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
            </button>
          )}
        </div>
        <AnimatePresence>
          {open && session.note && (
            <motion.div className="session-note"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22 }}
            >
              <p>"{session.note}"</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const BookShelf = () => {
  const { openAddModal } = useUIStore();
  const { items, updateItem, addItem } = useMediaStore();
  const [selectedBookId, setSelectedBookId] = useState(null);

  // Sync with store
  const books = items.filter(i => i.type === 'book');
  const allBookTags = Array.from(new Set(books.flatMap(b => b.genre || [])));
  const defaultBookTags = ['文學', '小說', '科幻', '心理學', '自我成長', '設計', '歷史'];
  const tagSuggestions = allBookTags.length > 0 ? allBookTags : defaultBookTags;

  // Seed data if store is completely empty (optional, but good for demo)
  React.useEffect(() => {
    if (items.length === 0) {
      DEMO_BOOKS.forEach(b => addItem({ ...b, type: 'book' }));
    }
  }, [items.length, addItem]);

  // Derived lists
  const currentlyReading = books.filter(b => b.status === 'doing');
  const wantToRead = books.filter(b => b.status === 'want');
  const finished = books.filter(b => b.status === 'done');

  const selectedBook = books.find(b => b.id === selectedBookId);

  // Session form state
  const [isAddingSession, setIsAddingSession] = useState(false);
  const [sessionForm, setSessionForm] = useState({ date: new Date().toISOString().split('T')[0], range: '', note: '' });

  // Book Edit form state
  const [isEditingBook, setIsEditingBook] = useState(false);
  const [editForm, setEditForm] = useState({});

  const getThickness = (pages) => {
    if (!pages || pages < 100) return 30;
    return Math.max(30, Math.min(60, Math.floor(pages / 10)));
  };

  const progressPct = selectedBook && selectedBook.pages
    ? Math.round(((selectedBook.pagesRead || 0) / selectedBook.pages) * 100)
    : 0;

  const handleBookClick = (book) => {
    setSelectedBookId(prev => prev === book.id ? null : book.id);
    setIsAddingSession(false);
    setIsEditingBook(false);
  };

  const handleEditToggle = () => {
    if (isEditingBook) {
      // Save
      updateItem(selectedBook.id, editForm);
      setIsEditingBook(false);
    } else {
      // Enter edit mode
      setEditForm({
        title: selectedBook.title,
        author: selectedBook.author,
        pages: selectedBook.pages || '',
        pagesRead: selectedBook.pagesRead || 0,
        synopsis: selectedBook.synopsis || selectedBook.notes || '',
        rating: selectedBook.rating || 0,
        status: selectedBook.status || 'want',
        genre: selectedBook.genre || []
      });
      setIsEditingBook(true);
    }
  };

  const handleAddSession = () => {
    if (!sessionForm.range) return;
    const currentSessions = selectedBook.sessions || [];
    const newSession = { ...sessionForm };
    updateItem(selectedBook.id, {
      sessions: [...currentSessions, newSession],
      // If we are adding a session, assume we are currently reading or finished it
    });
    setSessionForm({ date: new Date().toISOString().split('T')[0], range: '', note: '' });
    setIsAddingSession(false);
  };

  const renderShelf = (title, books, mode = 'spine') => (
    <div className="shelf-row">
      <h3 className="shelf-title">{title}</h3>
      <div className="shelf-board" />
      <div className={`books-container ${mode}-mode`}>
        {books.map((book, index) => {
          const isSelected = selectedBook?.id === book.id;
          const thickness = getThickness(book.pages);
          const wrapperWidth = mode === 'cover' ? 140 : thickness;
          return (
            <motion.div
              key={book.id}
              className={`book-wrapper${isSelected ? ' selected' : ''}`}
              style={{
                width: `${wrapperWidth}px`,
                zIndex: isSelected ? 50 : 10 - index,
                '--book-thickness': `${thickness}px`,
              }}
              onClick={() => handleBookClick(book)}
              animate={isSelected
                ? { y: -16 }
                : { y: 0 }}
              whileHover={{ y: isSelected ? -16 : -8 }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            >
              <div className={`book-3d${isSelected && mode === 'spine' ? ' show-cover' : ''}`}>
                <div className="book-front" style={{ backgroundImage: `url(${book.cover})` }} />
                <div className="book-back" style={{ backgroundColor: book.color }} />
                <div className="book-spine" style={{ backgroundColor: book.color }}>
                  <span className="spine-text">{book.title}</span>
                </div>
                <div className="book-top" />
                <div className="book-right" />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className={`bookshelf-page${selectedBook ? ' panel-open' : ''}`}>

      {/* ── Main Shelf Content ── */}
      <div className="shelf-content">
        <div className="page-header">
          <h1 className="section-title">我的圖書館</h1>
          <button className="btn btn-primary" onClick={() => openAddModal('book')}>
            <Plus size={18} /> 新增藏書
          </button>
        </div>
        <div className="bookcase">
          {renderShelf('Currently Reading', currentlyReading, 'cover')}
          {renderShelf('Next Up', wantToRead, 'spine')}
          {renderShelf('Finished', finished, 'spine')}
        </div>
      </div>

      {/* ── Right Side Panel ── */}
      <AnimatePresence>
        {selectedBook && (
          <motion.aside
            key="side-panel"
            className="book-side-panel"
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: 'spring', stiffness: 280, damping: 30 }}
          >
            {/* Panel Header */}
            <div className="panel-header" style={{ borderTopColor: selectedBook.color }}>
              <div className="panel-cover-row">
                {/* Mini 3D Book Wrapper for Drop Shadow */}
                <div className="panel-book-shadow-wrapper">
                  <div className="panel-book-3d" style={{ '--book-color': selectedBook.color || '#2D6A4F', '--book-thickness': '24px' }}>
                    <div className="pb-front" style={{ backgroundImage: `url(${selectedBook.cover})` }} />
                    <div className="pb-back" style={{ backgroundColor: selectedBook.color || '#2D6A4F' }} />
                    <div className="pb-spine" style={{ backgroundColor: selectedBook.color || '#2D6A4F' }} />
                    <div className="pb-pages" />
                  </div>
                </div>

                <div className="panel-title-group">
                  {isEditingBook ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                      <TagInput 
                        tags={editForm.genre || []}
                        onChange={(newTags) => setEditForm({...editForm, genre: newTags})}
                        suggestions={tagSuggestions}
                        placeholder="輸入標籤後按 Enter"
                      />
                      <input 
                        type="text" 
                        value={editForm.title} 
                        onChange={e => setEditForm({...editForm, title: e.target.value})}
                        style={{ fontSize: '1.2rem', fontWeight: 'bold', padding: '4px 8px', border: '1px solid var(--glass-border)', borderRadius: 4 }}
                        placeholder="書名"
                      />
                      <input 
                        type="text" 
                        value={editForm.author} 
                        onChange={e => setEditForm({...editForm, author: e.target.value})}
                        style={{ fontSize: '0.9rem', padding: '4px 8px', border: '1px solid var(--glass-border)', borderRadius: 4 }}
                        placeholder="作者"
                      />
                      <select 
                        value={editForm.status}
                        onChange={e => setEditForm({...editForm, status: e.target.value})}
                        style={{ fontSize: '0.85rem', padding: '4px 8px', border: '1px solid var(--glass-border)', borderRadius: 4 }}
                      >
                        <option value="want">想讀</option>
                        <option value="doing">閱讀中</option>
                        <option value="done">已讀完</option>
                      </select>
                    </div>
                  ) : (
                    <>
                      <div className="genre-tags">
                        {(selectedBook.genre || []).map(g => <span key={g} className="genre-tag">{g}</span>)}
                      </div>
                      <h2 className="panel-title">{selectedBook.title}</h2>
                      <p className="panel-author">{selectedBook.author}</p>
                      <StarRating rating={selectedBook.rating || 0} />
                    </>
                  )}
                </div>
              </div>

              {/* Progress bar */}
              {(selectedBook.pagesRead > 0 || selectedBook.pages > 0 || isEditingBook) && (
                <div className="panel-progress">
                  {isEditingBook ? (
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 12 }}>
                      <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>已讀頁數:</label>
                      <input 
                        type="number" 
                        value={editForm.pagesRead} 
                        onChange={e => setEditForm({...editForm, pagesRead: Number(e.target.value)})}
                        style={{ width: 60, padding: '2px 6px', borderRadius: 4, border: '1px solid var(--glass-border)' }}
                      />
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>/ 總頁數:</span>
                      <input 
                        type="number" 
                        value={editForm.pages} 
                        onChange={e => setEditForm({...editForm, pages: Number(e.target.value)})}
                        style={{ width: 60, padding: '2px 6px', borderRadius: 4, border: '1px solid var(--glass-border)' }}
                      />
                    </div>
                  ) : (
                    <>
                      <div className="progress-label">
                        <span><BookOpen size={12} /> {selectedBook.pagesRead || 0} / {selectedBook.pages || '?'} 頁</span>
                        <span className="progress-pct">{progressPct}%</span>
                      </div>
                      <div className="progress-track">
                        <motion.div
                          className="progress-fill"
                          style={{ backgroundColor: selectedBook.color || '#2D6A4F' }}
                          initial={{ width: 0 }}
                          animate={{ width: `${progressPct}%` }}
                          transition={{ delay: 0.3, duration: 0.8, ease: 'easeOut' }}
                        />
                      </div>
                    </>
                  )}
                </div>
              )}

              <div style={{ position: 'absolute', top: 16, right: 16, display: 'flex', gap: 6 }}>
                <button 
                  className="btn-icon" 
                  onClick={handleEditToggle}
                  style={{ background: isEditingBook ? 'var(--accent-primary)' : 'transparent', color: isEditingBook ? 'white' : 'var(--text-muted)' }}
                  title={isEditingBook ? "儲存" : "編輯"}
                >
                  {isEditingBook ? <Check size={16} /> : <Edit2 size={16} />}
                </button>
                {!isEditingBook && (
                  <button className="panel-close" onClick={() => setSelectedBookId(null)} style={{ position: 'static' }}>
                    <X size={18} />
                  </button>
                )}
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="panel-body">
              {/* Synopsis */}
              {(selectedBook.synopsis || selectedBook.notes || isEditingBook) && (
                <section className="panel-section">
                  <h4 className="panel-section-label"><FileText size={13} /> 簡介</h4>
                  {isEditingBook ? (
                    <textarea 
                      value={editForm.synopsis}
                      onChange={e => setEditForm({...editForm, synopsis: e.target.value})}
                      style={{ width: '100%', minHeight: 100, padding: '8px 12px', border: '1px solid var(--glass-border)', borderRadius: 4, resize: 'vertical' }}
                      placeholder="寫點書本簡介..."
                    />
                  ) : (
                    <p className="panel-synopsis">{selectedBook.synopsis || selectedBook.notes}</p>
                  )}
                </section>
              )}

              <div className="panel-divider" />

              {/* Reading Timeline */}
              <section className="panel-section">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <h4 className="panel-section-label" style={{ marginBottom: 0 }}>
                    <Calendar size={13} /> 閱讀紀錄
                    <span className="badge">{(selectedBook.sessions || []).length}</span>
                  </h4>
                  <button 
                    className="btn-icon" 
                    onClick={() => setIsAddingSession(!isAddingSession)}
                    style={{ padding: 4, borderRadius: 6, background: isAddingSession ? 'rgba(0,0,0,0.05)' : 'transparent' }}
                  >
                    <Plus size={16} />
                  </button>
                </div>

                <AnimatePresence>
                  {isAddingSession && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="session-add-form"
                      style={{ overflow: 'hidden', marginBottom: 16 }}
                    >
                      <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                        <input 
                          type="date" 
                          value={sessionForm.date}
                          onChange={e => setSessionForm({...sessionForm, date: e.target.value})}
                          style={{ flex: 1, padding: '6px 10px', borderRadius: 4, border: '1px solid var(--glass-border)' }}
                        />
                        <input 
                          type="text" 
                          placeholder="章節或頁數 (例: 第1章)" 
                          value={sessionForm.range}
                          onChange={e => setSessionForm({...sessionForm, range: e.target.value})}
                          style={{ flex: 2, padding: '6px 10px', borderRadius: 4, border: '1px solid var(--glass-border)' }}
                        />
                      </div>
                      <textarea
                        placeholder="心得筆記... (選填)"
                        value={sessionForm.note}
                        onChange={e => setSessionForm({...sessionForm, note: e.target.value})}
                        style={{ width: '100%', padding: '6px 10px', borderRadius: 4, border: '1px solid var(--glass-border)', minHeight: 60, marginBottom: 8, resize: 'vertical' }}
                      />
                      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                        <button className="btn btn-secondary" style={{ padding: '4px 12px', fontSize: '0.8rem' }} onClick={() => setIsAddingSession(false)}>取消</button>
                        <button className="btn btn-primary" style={{ padding: '4px 12px', fontSize: '0.8rem' }} onClick={handleAddSession} disabled={!sessionForm.range}>
                          儲存
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {(!selectedBook.sessions || selectedBook.sessions.length === 0) ? (
                  <p className="empty-hint">尚未開始閱讀，快來留下第一筆紀錄！</p>
                ) : (
                  <div className="sessions-timeline">
                    {selectedBook.sessions.map((s, i) => (
                      <ReadingSession key={i} session={s} />
                    ))}
                  </div>
                )}
              </section>

              {/* Personal Note */}
              {selectedBook.myNotes && (
                <>
                  <div className="panel-divider" />
                  <section className="panel-section">
                    <h4 className="panel-section-label"><Clock size={13} /> 我的心得</h4>
                    <blockquote className="my-note">{selectedBook.myNotes}</blockquote>
                  </section>
                </>
              )}

              <div style={{ height: 32 }} />
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BookShelf;
