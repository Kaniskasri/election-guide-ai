import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { useTranslation } from '../hooks/useTranslation';
import { useAppContext } from '../context/AppContext';

export default function MainLayout() {
  const t = useTranslation();
  const { state } = useAppContext();

  const getModeBadge = () => {
    if (state.mode === 'beginner') return <span className="bg-yellow-900/40 text-yellow-300 text-xs px-3 py-1 rounded-full">🌱 Beginner</span>;
    if (state.mode === 'standard') return <span className="bg-sky-900/40 text-sky-300 text-xs px-3 py-1 rounded-full">🙋 Standard</span>;
    if (state.mode === 'expert') return <span className="bg-purple-900/40 text-purple-300 text-xs px-3 py-1 rounded-full">🎓 Expert</span>;
    return null;
  };

  const navItems = [
    { path: '/app/timeline', label: t.tabs.timeline, icon: '🗓' },
    { path: '/app/steps', label: t.tabs.steps, icon: '👣' },
    { path: '/app/chat', label: t.tabs.chat, icon: '💬' },
    { path: '/app/quiz', label: t.tabs.quiz, icon: '🎯' },
    { path: '/app/compare', label: t.tabs.compare, icon: '🌍' }
  ];

  return (
    <div className="min-h-screen bg-dark text-white flex flex-col">
      {/* TopBar */}
      <header className="sticky top-0 z-50 bg-dark/80 backdrop-blur-md border-b border-border p-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🗳️</span>
          <span className="font-bold text-lg hidden sm:block bg-gradient-brand bg-clip-text text-transparent">ElectionGuide AI</span>
        </div>
        <div className="flex items-center gap-3">
          {getModeBadge()}
          <span className="uppercase text-xs font-bold text-muted border border-border px-2 py-1 rounded">{state.language}</span>
          <span className="text-xl">{state.country === 'india' ? '🇮🇳' : state.country === 'usa' ? '🇺🇸' : '🇬🇧'}</span>
        </div>
      </header>

      {/* TabNav */}
      <nav className="bg-card border-b border-border p-2 overflow-x-auto whitespace-nowrap">
        <div className="flex gap-2 max-w-4xl mx-auto px-2">
          {navItems.map(item => (
            <NavLink 
              key={item.path} 
              to={item.path}
              className={({isActive}) => `flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${isActive ? 'bg-card2 border border-border text-white' : 'text-muted hover:text-white'}`}
            >
              <span>{item.icon}</span>
              <span className="text-sm font-medium">{item.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl w-full mx-auto p-4 md:p-6 overflow-hidden flex flex-col">
        <Outlet />
      </main>
    </div>
  );
}
