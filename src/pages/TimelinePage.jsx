import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { electionPhases } from '../data/phases';
import { useAppContext } from '../context/AppContext';
import { useTranslation } from '../hooks/useTranslation';

function PhaseCard({ phase, index }) {
  const [expanded, setExpanded] = useState(false);
  const { state: { mode }, dispatch } = useAppContext();
  const navigate = useNavigate();

  const handleAskAI = (e) => {
    e.stopPropagation();
    dispatch({
      type: 'SET_PREFILLED',
      payload: `Tell me more about "${phase.title}" in the election process`
    });
    navigate('/app/chat');
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 0, y: 0 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.08 }}
      onClick={() => setExpanded(!expanded)}
      className={`bg-card border rounded-2xl p-5 cursor-pointer transition-colors
        ${expanded ? 'border-sky' : 'border-border hover:border-pink'}`}
    >
      <motion.div layout className="flex items-start gap-4">
        <div 
          className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0"
          style={{ backgroundColor: `${phase.color}20`, color: phase.color }}
        >
          {phase.icon}
        </div>
        <div className="flex-1">
          <div className="text-xs uppercase font-bold tracking-wider mb-1 text-muted">Phase {phase.id}</div>
          <h3 className="text-lg font-bold mb-1">{phase.title}</h3>
          <p className="text-sm text-muted">{phase.tagline}</p>
        </div>
      </motion.div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="pt-4 mt-4 border-t border-border">
              <p className="text-sm leading-relaxed mb-4">{phase.details[mode]}</p>
              <div className="flex items-center justify-between">
                <div className="text-xs text-muted flex items-center gap-1">
                  <span>⏱️</span> {phase.timeline}
                </div>
                <button 
                  onClick={handleAskAI}
                  className="text-xs bg-card2 border border-border hover:border-pink px-3 py-1.5 rounded-full transition-colors flex items-center gap-1"
                >
                  Ask AI ✨
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function TimelinePage() {
  const t = useTranslation();

  return (
    <div className="flex-1 overflow-y-auto pb-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-1">{t.timeline.heading}</h1>
        <p className="text-muted">{t.timeline.subtitle}</p>
      </div>

      {/* Timeline Strip */}
      <div className="flex overflow-x-auto gap-4 mb-8 pb-4 no-scrollbar items-center">
        {electionPhases.map((p, i) => (
          <React.Fragment key={p.id}>
            <div className="flex flex-col items-center gap-2 shrink-0">
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border-2"
                style={{ borderColor: p.color, backgroundColor: `${p.color}20`, color: p.color }}
              >
                {p.id}
              </div>
              <span className="text-[10px] text-muted max-w-[60px] text-center truncate">{p.title}</span>
            </div>
            {i < electionPhases.length - 1 && (
              <div className="h-[2px] w-8 shrink-0 bg-border relative top-[-10px]"></div>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {electionPhases.map((phase, index) => (
          <PhaseCard key={phase.id} phase={phase} index={index} />
        ))}
      </div>
    </div>
  );
}
