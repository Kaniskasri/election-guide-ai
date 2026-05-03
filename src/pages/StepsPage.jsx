import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { stepsData } from '../data/steps';
import { useTranslation } from '../hooks/useTranslation';

const ProgressBar = ({ current, total }) => {
  const percent = Math.round((current / total) * 100);
  return (
    <div className="w-full mb-6">
      <div className="w-full bg-card2 border border-border rounded-full h-2 overflow-hidden">
        <div
          className="h-full transition-all duration-500"
          style={{ width: `${percent}%`, background: 'linear-gradient(90deg, #e8579a, #4fc3f7)' }}
        />
      </div>
      <p className="text-muted text-sm mt-2 text-right">{percent}% Complete</p>
    </div>
  );
};

export default function StepsPage() {
  const { state: { currentStep, completedSteps }, dispatch } = useAppContext();
  const navigate = useNavigate();
  const t = useTranslation();
  
  const step = stepsData[currentStep];
  const isCompleted = completedSteps.includes(step.id);

  const handleNext = () => {
    if (currentStep < stepsData.length - 1) {
      dispatch({ type: 'SET_STEP', payload: currentStep + 1 });
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      dispatch({ type: 'SET_STEP', payload: currentStep - 1 });
    }
  };

  const handleComplete = () => {
    if (!isCompleted) {
      dispatch({ type: 'COMPLETE_STEP', payload: step.id });
    }
    handleNext();
  };

  const handleTellMeMore = () => {
    dispatch({
      type: 'SET_PREFILLED',
      payload: `Explain Step ${step.id}: "${step.title}" in detail`
    });
    navigate('/app/chat');
  };

  return (
    <div className="flex flex-col h-full">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-1">{t.steps.heading}</h1>
        <ProgressBar current={completedSteps.length} total={stepsData.length} />
      </div>

      <div className="flex-1 flex flex-col md:flex-row gap-6 overflow-hidden">
        {/* Sidebar */}
        <div className="hidden md:flex flex-col w-1/3 bg-card border border-border rounded-2xl p-4 overflow-y-auto">
          <h3 className="font-bold text-sm text-muted uppercase mb-4">All Steps</h3>
          <div className="space-y-2">
            {stepsData.map((s, i) => (
              <div 
                key={s.id}
                onClick={() => dispatch({ type: 'SET_STEP', payload: i })}
                className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer text-sm transition-colors
                  ${i === currentStep ? 'bg-card2 border border-border text-white' : 'hover:bg-card2/50 text-muted'}
                `}
              >
                <div className="w-5 flex justify-center">
                  {completedSteps.includes(s.id) ? <span className="text-success text-xs">✅</span> : <span className="text-[10px] opacity-50">{s.id}</span>}
                </div>
                <span className="truncate">{s.title}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Main Step Card */}
        <div className="flex-1 flex flex-col">
          <div className="flex-1 bg-card border border-border rounded-2xl p-6 md:p-8 flex flex-col justify-center relative overflow-hidden">
            {/* Phase tag */}
            <div className="absolute top-6 left-6 px-3 py-1 bg-pink/10 text-pink rounded-full text-xs font-bold uppercase">
              Phase {step.phase}
            </div>
            
            <div className="text-center mt-8">
              <div className="text-6xl mb-6">{step.icon}</div>
              <div className="text-sm text-muted mb-2">Step {step.id} of {stepsData.length}</div>
              <h2 className="text-2xl md:text-3xl font-bold mb-6 leading-tight">{step.title}</h2>
              
              <button 
                onClick={handleTellMeMore}
                className="bg-card2 border border-border hover:border-pink px-6 py-3 rounded-xl transition-all inline-flex items-center gap-2"
              >
                <span>✨</span> {t.steps.tellMore}
              </button>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-4">
            <button 
              onClick={handlePrev}
              disabled={currentStep === 0}
              className={`px-4 py-3 rounded-xl border font-medium ${currentStep === 0 ? 'border-border text-muted opacity-50 cursor-not-allowed' : 'border-border text-white hover:bg-card2'}`}
            >
              {t.steps.prev}
            </button>
            
            <div className="flex gap-2">
              {!isCompleted && (
                <button 
                  onClick={handleComplete}
                  className="px-4 py-3 rounded-xl border border-success text-success hover:bg-success/10 font-medium"
                >
                  Mark Complete
                </button>
              )}
              <button 
                onClick={handleNext}
                disabled={currentStep === stepsData.length - 1}
                className={`px-6 py-3 rounded-xl font-medium ${currentStep === stepsData.length - 1 ? 'bg-card border border-border text-muted cursor-not-allowed' : 'bg-gradient-brand text-white shadow-lg'}`}
              >
                {t.steps.next}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
