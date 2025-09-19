import React from 'react';
import { useApp } from '../../context/AppContext';
import Header from './Header';
import Sidebar from './Sidebar';
import Breadcrumbs from './Breadcrumbs';

function Layout({ children }) {
  const { state } = useApp();

  return (
    <div className="min-h-screen bg-primary-50">
      <Header />
      
      <div className="flex">
        <Sidebar />
        
        <main className={`flex-1 transition-all duration-300 ${
          state.sidebarOpen ? 'ml-80' : 'ml-16'
        }`}>
          <div className="p-6">
            <Breadcrumbs />
            
            <div className="mt-6">
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Layout;