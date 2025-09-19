import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Bars3Icon, 
  MagnifyingGlassIcon, 
  UserCircleIcon,
  BellIcon,
  SunIcon,
  MoonIcon
} from '@heroicons/react/24/outline';

function Header() {
  const { state, actions } = useApp();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    // TODO: Implementar búsqueda
    console.log('Searching:', searchQuery);
  };

  const toggleTheme = () => {
    const newTheme = state.theme === 'light' ? 'dark' : 'light';
    actions.setTheme(newTheme);
  };

  return (
    <header className="bg-white shadow-soft border-b border-primary-100 sticky top-0 z-50">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Left section */}
        <div className="flex items-center space-x-4">
          <button
            onClick={actions.toggleSidebar}
            className="p-2 rounded-lg hover:bg-primary-50 transition-colors"
            aria-label="Toggle sidebar"
          >
            <Bars3Icon className="h-6 w-6 text-primary-700" />
          </button>
          
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">B</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-primary-800">
                BioTech Study
              </h1>
              <p className="text-xs text-primary-600">
                Plataforma de Estudio Interactiva
              </p>
            </div>
          </div>
        </div>

        {/* Center section - Search */}
        <div className="flex-1 max-w-md mx-8">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              placeholder="Buscar temas, conceptos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-primary-50 border border-primary-200 rounded-lg 
                         focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                         placeholder-primary-500 text-primary-800"
            />
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-primary-500" />
          </form>
        </div>

        {/* Right section */}
        <div className="flex items-center space-x-4">
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-primary-50 transition-colors"
            aria-label="Toggle theme"
          >
            {state.theme === 'light' ? (
              <MoonIcon className="h-5 w-5 text-primary-700" />
            ) : (
              <SunIcon className="h-5 w-5 text-primary-700" />
            )}
          </button>

          {/* Notifications */}
          <button className="p-2 rounded-lg hover:bg-primary-50 transition-colors relative">
            <BellIcon className="h-5 w-5 text-primary-700" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
          </button>

          {/* User menu */}
          <div className="flex items-center space-x-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-primary-800">Estudiante</p>
              <p className="text-xs text-primary-600">Biotecnología</p>
            </div>
            <UserCircleIcon className="h-8 w-8 text-primary-700 cursor-pointer hover:text-primary-800 transition-colors" />
          </div>
        </div>
      </div>

      {/* Progress bar - show when topic is active */}
      {state.currentTopic && (
        <div className="h-1 bg-primary-100">
          <div 
            className="h-full bg-primary-500 transition-all duration-300"
            style={{ width: '45%' }} // TODO: Calculate actual progress
          ></div>
        </div>
      )}
    </header>
  );
}

export default Header;