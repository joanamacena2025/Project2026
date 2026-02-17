
import React, { useState, useEffect } from 'react';
import { BLUEPRINT_STAGES } from './constants';
import { BlueprintStage, AIInsight } from './types';
import { StageCard } from './components/StageCard';
import { ToolList } from './components/ToolList';
import { getStageInsight } from './services/geminiService';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const App: React.FC = () => {
  const [selectedStage, setSelectedStage] = useState<BlueprintStage>(BLUEPRINT_STAGES[0]);
  const [aiInsight, setAiInsight] = useState<AIInsight | null>(null);
  const [loadingInsight, setLoadingInsight] = useState(false);

  useEffect(() => {
    const fetchInsight = async () => {
      setLoadingInsight(true);
      const insight = await getStageInsight(selectedStage.title, selectedStage.description);
      setAiInsight(insight);
      setLoadingInsight(false);
    };
    fetchInsight();
  }, [selectedStage]);

  const riskData = [
    { name: 'Risk', value: selectedStage.riskFactor },
    { name: 'Remaining', value: 10 - selectedStage.riskFactor }
  ];

  return (
    <div className="min-h-screen text-slate-200 p-4 md:p-8 flex flex-col items-center">
      {/* Header */}
      <header className="max-w-6xl w-full text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent mb-4">
          Tax Lien AI Blueprint
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto">
          The comprehensive mapping of modern AI ecosystems and specialized software stacks used to dominate the tax lien and deed investment markets.
        </p>
      </header>

      {/* Main Grid */}
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Stages Selector */}
        <div className="lg:col-span-4 space-y-4">
          <h2 className="text-sm font-bold text-slate-500 uppercase tracking-widest px-1">Investment Lifecycle</h2>
          <div className="flex flex-col gap-4">
            {BLUEPRINT_STAGES.map((stage) => (
              <StageCard 
                key={stage.id} 
                stage={stage} 
                isActive={selectedStage.id === stage.id} 
                onClick={() => setSelectedStage(stage)}
              />
            ))}
          </div>
        </div>

        {/* Center/Right Column: Details Panel */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-slate-800/40 border border-slate-700 rounded-2xl p-6 md:p-8 backdrop-blur-sm">
            
            {/* Stage Title Area */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-4xl">{selectedStage.icon}</span>
                  <h2 className="text-3xl font-bold text-white tracking-tight">{selectedStage.title}</h2>
                </div>
                <p className="text-slate-400 max-w-xl">
                  {selectedStage.description}
                </p>
              </div>
              
              {/* Risk Meter */}
              <div className="flex items-center gap-4 bg-slate-900/50 p-4 rounded-xl border border-slate-700/50">
                <div className="w-20 h-20">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={riskData}
                        cx="50%"
                        cy="50%"
                        innerRadius={25}
                        outerRadius={35}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        <Cell fill={selectedStage.riskFactor > 7 ? '#f87171' : '#60a5fa'} />
                        <Cell fill="#1e293b" stroke="none" />
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter">Volatility Index</div>
                  <div className="text-2xl font-black text-white">{selectedStage.riskFactor}/10</div>
                </div>
              </div>
            </div>

            {/* AI Insights Bar */}
            <div className={`transition-all duration-500 bg-gradient-to-r from-blue-900/20 to-indigo-900/20 border-l-4 border-indigo-500 p-6 rounded-r-xl mb-8 ${loadingInsight ? 'opacity-50 animate-pulse' : 'opacity-100'}`}>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-indigo-400">✨</span>
                <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest">Live Gemini AI Insight</span>
              </div>
              {loadingInsight ? (
                <p className="text-slate-400 text-sm italic">Analyzing stage dynamics...</p>
              ) : aiInsight ? (
                <div className="space-y-3">
                  <p className="text-slate-200 font-medium leading-relaxed">{aiInsight.summary}</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                    <div className="bg-indigo-500/10 p-3 rounded border border-indigo-500/20">
                      <div className="text-[10px] uppercase font-bold text-indigo-300 mb-1">Strategic Advice</div>
                      <p className="text-xs text-indigo-100 italic">{aiInsight.strategicAdvice}</p>
                    </div>
                    <div className="bg-blue-500/10 p-3 rounded border border-blue-500/20">
                      <div className="text-[10px] uppercase font-bold text-blue-300 mb-1">Market Trend</div>
                      <p className="text-xs text-blue-100">{aiInsight.marketTrend}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-slate-500 text-sm">Failed to generate real-time insights. Check API configuration.</p>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Software Stack */}
              <ToolList tools={selectedStage.softwareStack} />

              {/* AI Capabilities */}
              <div className="space-y-4">
                <h4 className="text-purple-400 text-xs font-bold uppercase tracking-widest mb-2">Native AI Functions</h4>
                <ul className="space-y-3">
                  {selectedStage.aiCapabilities.map((cap, i) => (
                    <li key={i} className="flex items-start gap-3 group">
                      <span className="mt-1 flex-shrink-0 w-4 h-4 rounded-full border border-purple-500/50 flex items-center justify-center text-[10px] text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-colors">
                        ✓
                      </span>
                      <span className="text-sm text-slate-300 group-hover:text-white transition-colors">
                        {cap}
                      </span>
                    </li>
                  ))}
                </ul>
                
                {/* Visual Placeholder */}
                <div className="mt-8 rounded-xl overflow-hidden relative group">
                  <img 
                    src={`https://picsum.photos/seed/${selectedStage.id}/600/300`} 
                    alt="Process Visualization" 
                    className="w-full h-40 object-cover opacity-40 group-hover:opacity-60 transition-opacity"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 flex items-end p-4">
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Concept Diagram Reference</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Footer / Status Bar */}
      <footer className="mt-12 w-full max-w-7xl border-t border-slate-800 pt-8 pb-12 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-xs">
        <div>
          &copy; 2024 Advanced Real Estate Technologies • Blueprint V1.0.4
        </div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-blue-400 transition-colors">Documentation</a>
          <a href="#" className="hover:text-blue-400 transition-colors">API Keys</a>
          <a href="#" className="hover:text-blue-400 transition-colors">Legal Frameworks</a>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          Gemini Live Service Connected
        </div>
      </footer>
    </div>
  );
};

export default App;
