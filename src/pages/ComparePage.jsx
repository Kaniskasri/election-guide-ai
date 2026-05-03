import React from 'react';
import { countriesData } from '../data/countries';
import { useAppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';

function CountryCard({ data }) {
  return (
    <div className="bg-card border border-border rounded-2xl p-6 hover:border-sky transition-colors flex flex-col">
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border">
        <span className="text-4xl">{data.flag}</span>
        <h2 className="text-2xl font-bold">{data.country}</h2>
      </div>
      
      <div className="space-y-4 flex-1">
        <div>
          <div className="text-xs text-muted uppercase font-bold tracking-wide mb-1">Election Type</div>
          <div className="font-medium">{data.electionType}</div>
        </div>
        <div>
          <div className="text-xs text-muted uppercase font-bold tracking-wide mb-1">Voting Method</div>
          <div className="font-medium">{data.votingMethod}</div>
        </div>
        <div>
          <div className="text-xs text-muted uppercase font-bold tracking-wide mb-1">Voting Age & Term</div>
          <div className="font-medium">Age {data.votingAge} • {data.termLength}</div>
        </div>
        <div>
          <div className="text-xs text-muted uppercase font-bold tracking-wide mb-1">Registration</div>
          <div className="font-medium">{data.registrationMethod}</div>
        </div>
        <div className="bg-card2 p-3 rounded-xl border border-border mt-4">
          <div className="text-xs text-pink uppercase font-bold tracking-wide mb-1 flex items-center gap-1"><span>✨</span> Unique Feature</div>
          <div className="text-sm font-medium">{data.uniqueFeature}</div>
        </div>
      </div>
    </div>
  );
}

export default function ComparePage() {
  const { dispatch } = useAppContext();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full overflow-y-auto pb-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-1">Compare Election Systems</h1>
        <p className="text-muted">How democracies differ across the globe</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {countriesData.map(c => (
          <CountryCard key={c.country} data={c} />
        ))}
      </div>

      <div className="flex justify-center">
        <button
          onClick={() => {
            dispatch({ type: 'SET_PREFILLED', payload: 'Compare elections in India vs USA vs UK in detail' });
            navigate('/app/chat');
          }}
          className="px-8 py-4 rounded-xl text-white font-bold bg-gradient-brand shadow-lg hover:opacity-90 transition-all flex items-center gap-2"
        >
          <span>🤖</span> Ask AI to Compare All Three →
        </button>
      </div>
    </div>
  );
}
