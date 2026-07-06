import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import MediaForm from '../common/MediaForm';

const Layout = () => {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <Outlet />
      </main>
      <MediaForm />
    </div>
  );
};

export default Layout;
