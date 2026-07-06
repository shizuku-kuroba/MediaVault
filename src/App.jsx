import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import BookShelf from './pages/BookShelf';
import MusicRoom from './pages/MusicRoom';
import Cinema from './pages/Cinema';
import Showcase from './pages/Showcase';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="books" element={<BookShelf />} />
        <Route path="music" element={<MusicRoom />} />
        <Route path="cinema" element={<Cinema />} />
        <Route path="showcase" element={<Showcase />} />
      </Route>
    </Routes>
  );
}

export default App;
