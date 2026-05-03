import React, { useState, useEffect, useRef } from 'react';
import { useAppContext } from '../context/AppContext';
import { useTranslation } from '../hooks/useTranslation';
import { useGemini } from '../hooks/useGemini';

export default function ChatPage() {
  const t = useTranslation();
  const { state, dispatch } = useAppContext();
  const prefilledMessage = state?.prefilledMessage;
  const { callGemini, isLoading } = useGemini();
  const messagesEndRef = useRef(null);

  const [messages, setMessages] = useState([
    { id: 1, role: 'assistant', content: '👋 Hi! I am your Election Guide AI. Ask me anything!' }
  ]);
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  useEffect(() => {
    if (prefilledMessage) {
      setInputValue(prefilledMessage);
      dispatch({ type: 'SET_PREFILLED', payload: '' });
      // We don't auto-send, let the user review it before sending
    }
  }, [prefilledMessage, dispatch]);

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;
    
    const userMsg = { id: Date.now(), role: 'user', content: inputValue.trim() };
    const updatedMessages = [...messages, userMsg];
    
    setMessages(updatedMessages);
    setInputValue('');
    
    try {
      const reply = await callGemini(updatedMessages);
      setMessages(prev => [...prev, { id: Date.now(), role: 'assistant', content: reply }]);
    } catch (e) {
      setMessages(prev => [...prev, { id: Date.now(), role: 'assistant', content: '⚠️ Could not connect. Please try again.' }]);
    }
  };

  const chips = [
    "How do I register to vote?",
    "What is an EVM?",
    "How are votes counted?",
    "What if I miss voting day?"
  ];

  const handleChipClick = (text) => {
    setInputValue(text);
  };

  return (
    <div className="flex flex-col h-full overflow-hidden bg-card border border-border rounded-2xl relative">
      {/* Message List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div 
              className={`max-w-[85%] sm:max-w-[75%] px-4 py-3 text-sm rounded-2xl ${
                m.role === 'user' 
                  ? 'bg-gradient-brand text-white rounded-tr-sm' 
                  : 'bg-card2 border border-border text-white rounded-tl-sm'
              }`}
            >
              <div className="whitespace-pre-wrap">
                {m.content}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-card2 border border-border rounded-2xl rounded-tl-sm px-4 py-3 flex gap-1">
              <span className="w-2 h-2 rounded-full bg-pink animate-bounce" style={{animationDelay: '0ms'}}></span>
              <span className="w-2 h-2 rounded-full bg-pink animate-bounce" style={{animationDelay: '150ms'}}></span>
              <span className="w-2 h-2 rounded-full bg-pink animate-bounce" style={{animationDelay: '300ms'}}></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-card border-t border-border">
        {/* Chips */}
        {messages.length === 1 && (
          <div className="flex overflow-x-auto gap-2 pb-3 no-scrollbar">
            {chips.map((chip, i) => (
              <button 
                key={i}
                onClick={() => handleChipClick(chip)}
                className="whitespace-nowrap px-3 py-1.5 rounded-full border border-border bg-card2 text-xs text-muted hover:text-white hover:border-pink transition-colors"
              >
                {chip}
              </button>
            ))}
          </div>
        )}

        <div className="flex gap-2">
          <input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={t.chat.placeholder}
            className="flex-1 bg-card2 border border-border rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-sky transition-colors"
          />
          <button 
            onClick={handleSend}
            disabled={!inputValue.trim() || isLoading}
            className={`px-6 py-3 rounded-xl font-bold transition-all ${
              !inputValue.trim() || isLoading 
                ? 'bg-card2 text-muted border border-border' 
                : 'bg-gradient-brand text-white shadow-lg'
            }`}
          >
            {t.chat.send}
          </button>
        </div>
      </div>
    </div>
  );
}
