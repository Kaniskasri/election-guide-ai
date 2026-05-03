import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { useTranslation } from '../hooks/useTranslation';
import { quizBank } from '../data/quizBank';
import { useNavigate } from 'react-router-dom';

export default function QuizPage() {
  const { state: { mode }, dispatch } = useAppContext();
  const t = useTranslation();
  const navigate = useNavigate();
  
  const questions = quizBank[mode];
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [showScore, setShowScore] = useState(false);

  const question = questions[currentQ];

  const handleSelect = (index) => {
    if (answered) return;
    setSelectedAnswer(index);
    setAnswered(true);
    if (index === question.correct) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
      setSelectedAnswer(null);
      setAnswered(false);
    } else {
      setShowScore(true);
    }
  };

  const handleRestart = () => {
    setCurrentQ(0);
    setSelectedAnswer(null);
    setScore(0);
    setAnswered(false);
    setShowScore(false);
  };

  const getOptionClass = (optionIndex) => {
    const base = 'w-full text-left px-5 py-4 rounded-xl border-2 text-sm md:text-base font-medium transition-all';
    if (!answered) return `${base} border-border bg-card2 hover:border-sky text-white`;
    if (optionIndex === question.correct) return `${base} border-success bg-green-900/30 text-green-300 shadow-[0_0_15px_rgba(74,222,128,0.2)]`;
    if (optionIndex === selectedAnswer) return `${base} border-error bg-red-900/30 text-red-300`;
    return `${base} border-border bg-card2 text-muted opacity-40`;
  };

  if (showScore) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-card border border-border rounded-2xl p-8 text-center">
        <div className="text-6xl mb-4">
          {score === questions.length ? '🏆' : score > questions.length / 2 ? '🌟' : '📚'}
        </div>
        <h2 className="text-2xl font-bold mb-2">{t.quiz.score}: {score} / {questions.length}</h2>
        <p className="text-muted mb-8 max-w-md">
          {score === questions.length 
            ? "Perfect! You're a civic champion!" 
            : "Keep learning — you're getting there! Explore the timeline to discover more."}
        </p>
        <div className="flex gap-4">
          <button 
            onClick={handleRestart}
            className="px-6 py-3 rounded-xl border border-border hover:bg-card2 font-semibold"
          >
            {t.quiz.restart}
          </button>
          <button 
            onClick={() => navigate('/app/timeline')}
            className="px-6 py-3 rounded-xl bg-gradient-brand text-white font-semibold shadow-lg hover:opacity-90 transition-opacity"
          >
            Back to Timeline
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full max-w-2xl mx-auto w-full">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">{t.quiz.heading}</h1>
        <div className="bg-card2 px-3 py-1 rounded-full text-xs font-bold border border-border text-muted uppercase">
          {mode} mode
        </div>
      </div>

      <div className="bg-card border border-border rounded-2xl p-6 md:p-8 flex-1 flex flex-col">
        <div className="mb-8">
          <div className="text-sm font-bold text-pink mb-2 uppercase tracking-wide">
            Question {currentQ + 1} of {questions.length}
          </div>
          <h2 className="text-xl md:text-2xl font-bold leading-tight">{question.question}</h2>
        </div>

        <div className="space-y-3 flex-1">
          {question.options.map((opt, i) => (
            <button 
              key={i} 
              onClick={() => handleSelect(i)}
              className={getOptionClass(i)}
            >
              {opt}
            </button>
          ))}
        </div>

        {answered && (
          <div className="mt-8 pt-6 border-t border-border animate-fade-in">
            <div className={`p-4 rounded-xl ${selectedAnswer === question.correct ? 'bg-green-900/20 border border-success/30' : 'bg-card2 border border-border'}`}>
              <p className="text-sm leading-relaxed"><span className="font-bold">{selectedAnswer === question.correct ? 'Correct! ' : 'Explanation: '}</span>{question.explanation}</p>
            </div>
            <button 
              onClick={handleNext}
              className="w-full mt-4 bg-gradient-brand text-white font-bold py-4 rounded-xl shadow-lg hover:opacity-90 transition-opacity"
            >
              {currentQ < questions.length - 1 ? 'Next Question →' : 'See Final Score'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
