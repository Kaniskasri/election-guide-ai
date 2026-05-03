import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

export default function WelcomeScreen() {
  const [selectedMode, setSelectedMode] = useState(null);
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [selectedCountry, setSelectedCountry] = useState(null);
  const navigate = useNavigate();
  const { dispatch } = useAppContext();

  const handleStart = () => {
    dispatch({ type: 'SET_MODE', payload: selectedMode });
    dispatch({ type: 'SET_LANGUAGE', payload: selectedLanguage });
    dispatch({ type: 'SET_COUNTRY', payload: selectedCountry });
    navigate('/app/timeline');
  };

  const modes = [
    { id: 'beginner', icon: '🌱', title: 'Beginner', desc: 'Simple language, easy examples' },
    { id: 'standard', icon: '🙋', title: 'Standard', desc: 'Clear and easy to follow' },
    { id: 'expert', icon: '🎓', title: 'Expert', desc: 'Deep dive into policy & law' }
  ];

  const countries = [
    { id: 'india', flag: '🇮🇳', name: 'India' },
    { id: 'usa', flag: '🇺🇸', name: 'USA' },
    { id: 'uk', flag: '🇬🇧', name: 'UK' }
  ];

  const languages = [
    { code: 'en', name: 'English' }, { code: 'ta', name: 'Tamil' },
    { code: 'hi', name: 'Hindi' }, { code: 'te', name: 'Telugu' },
    { code: 'kn', name: 'Kannada' }, { code: 'ml', name: 'Malayalam' },
    { code: 'bn', name: 'Bengali' }, { code: 'mr', name: 'Marathi' }
  ];

  return (
    <div className="min-h-screen bg-dark flex flex-col items-center justify-center p-6 text-white">
      <div className="max-w-2xl w-full space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold bg-gradient-brand bg-clip-text text-transparent mb-2">Understand Elections. In Your Way.</h1>
          <p className="text-muted">Select your preferences to personalize your AI guide.</p>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold">1. Choose your level</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {modes.map(m => (
              <div 
                key={m.id} 
                onClick={() => setSelectedMode(m.id)}
                className={`bg-card p-4 rounded-2xl cursor-pointer border-2 transition-all ${selectedMode === m.id ? (m.id==='beginner' ? 'border-yellow-400' : m.id==='standard' ? 'border-sky-400' : 'border-purple-400') : 'border-border hover:border-pink'}`}
              >
                <div className="text-3xl mb-2">{m.icon}</div>
                <h3 className="font-bold">{m.title}</h3>
                <p className="text-sm text-muted">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">2. Language</h2>
            <select 
              value={selectedLanguage} 
              onChange={e => setSelectedLanguage(e.target.value)}
              className="w-full bg-card border border-border rounded-xl px-4 py-3 outline-none focus:border-pink appearance-none"
            >
              {languages.map(l => (
                <option key={l.code} value={l.code}>{l.name}</option>
              ))}
            </select>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-semibold">3. Region</h2>
            <div className="flex gap-4">
              {countries.map(c => (
                <button
                  key={c.id}
                  onClick={() => setSelectedCountry(c.id)}
                  className={`flex-1 bg-card py-3 rounded-xl border-2 transition-all text-2xl ${selectedCountry === c.id ? 'border-sky' : 'border-border hover:border-pink'}`}
                >
                  {c.flag}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button 
          onClick={handleStart}
          disabled={!selectedMode || !selectedCountry}
          className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${!selectedMode || !selectedCountry ? 'bg-card border border-border text-muted cursor-not-allowed' : 'bg-gradient-brand text-white shadow-lg hover:opacity-90'}`}
        >
          Start Learning →
        </button>
      </div>
    </div>
  );
}
