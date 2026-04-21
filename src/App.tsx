/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Scale, 
  PlusCircle, 
  MinusCircle, 
  Trophy, 
  LayoutGrid, 
  ArrowRight, 
  RefreshCw,
  Zap,
  Target,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  ChevronRight,
  Brain
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { analyzeDecision, AnalysisType, ProsConsResult, ComparisonResult, SWOTResult } from './lib/gemini';

export default function App() {
  const [decision, setDecision] = useState('');
  const [analysisType, setAnalysisType] = useState<AnalysisType>('pros_cons');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!decision.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await analyzeDecision(decision, analysisType);
      setResult(data);
    } catch (err) {
      console.error(err);
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setDecision('');
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-brand selection:text-white">
      {/* Header */}
      <header className="border-b border-black/5 bg-white/80 backdrop-blur-md text-fg-dark sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-8 h-20 flex items-center justify-between">
          <div className="flex flex-col cursor-pointer group" onClick={handleReset}>
            <h1 className="serif text-3xl text-brand group-hover:opacity-80 transition-opacity">The Tiebreaker</h1>
            <p className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold">AI-Assisted Strategic Decisiveness</p>
          </div>
          <button 
            onClick={handleReset}
            className="text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-brand flex items-center gap-2 transition-colors"
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            New Scenario
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full px-8 py-12">
        <AnimatePresence mode="wait">
          {!result && !loading ? (
            <motion.div 
              key="input"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
            >
              <div className="lg:col-span-5 space-y-8">
                <div className="space-y-4">
                  <h2 className="serif text-6xl leading-[0.9] text-fg-dark italic">Facing a <span className="text-brand">Crossroad?</span></h2>
                  <p className="text-slate-500 font-light text-lg leading-relaxed max-w-sm">
                    Strategic intuition meets analytical precision. Decode your dilemma with objective AI modeling.
                  </p>
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold block">Methodology</label>
                  <div className="flex flex-wrap gap-3">
                    {[
                      { id: 'pros_cons', title: 'Pros & Cons' },
                      { id: 'comparison', title: 'Comparison' },
                      { id: 'swot', title: 'SWOT' },
                    ].map((type) => (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setAnalysisType(type.id as AnalysisType)}
                        className={`px-4 py-2 text-[10px] uppercase tracking-widest font-bold border rounded transition-all ${
                          analysisType === type.id 
                            ? 'border-brand text-brand bg-brand/5 shadow-sm' 
                            : 'border-black/5 text-slate-400 hover:border-slate-200 hover:text-slate-600'
                        }`}
                      >
                        {type.title}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <form onSubmit={handleAnalyze} className="lg:col-span-7 space-y-6">
                <div className="glass-card p-1 shadow-xl shadow-black/[0.02]">
                  <textarea
                    rows={6}
                    value={decision}
                    onChange={(e) => setDecision(e.target.value)}
                    placeholder="Describe your dilemma in detail..."
                    className="w-full bg-transparent border-none rounded-lg p-6 text-xl serif leading-relaxed text-fg-dark placeholder:text-slate-200 outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={!decision.trim()}
                  className="w-full bg-fg-dark text-white py-5 rounded-lg font-black text-sm uppercase tracking-[0.2em] shadow-lg hover:bg-black hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-30 disabled:grayscale disabled:cursor-not-allowed flex items-center justify-center gap-3"
                >
                  Analyze Strategic Scenario
                  <ArrowRight size={18} />
                </button>
                
                <p className="text-center text-[10px] text-slate-300 uppercase tracking-[0.3em] italic">
                  Tiebreaker Intelligence Engine v4.0.0
                </p>
              </form>
            </motion.div>
          ) : loading ? (
            <motion.div 
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-md mx-auto text-center py-32"
            >
              <div className="relative w-32 h-32 mx-auto mb-12">
                <motion.div 
                  className="absolute inset-0 border-[1px] border-brand/20 rounded-full"
                  animate={{ rotate: 360, scale: [1, 1.1, 1] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                />
                <motion.div 
                  className="absolute inset-2 border-[1px] border-t-brand border-r-transparent border-b-transparent border-l-transparent rounded-full"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                />
                <div className="absolute inset-0 flex items-center justify-center text-brand">
                  <Scale size={40} strokeWidth={1} />
                </div>
              </div>
              <h2 className="serif text-3xl mb-4 italic text-brand">Synthesizing Data</h2>
              <p className="text-slate-400 text-xs uppercase tracking-[0.4em] font-light">
                Modeling potential outcomes
              </p>
            </motion.div>
          ) : result ? (
            <motion.div 
              key="result"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-12"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-black/5 pb-8 gap-6">
                <div className="max-w-2xl">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-brand font-black mb-4 block">Strategic Artifact</span>
                  <h2 className="serif text-4xl italic text-fg-dark mb-4 uppercase tracking-tighter">The Analysis</h2>
                  <div className="glass-card p-6 border-brand-muted/30 bg-white shadow-sm">
                    <p className="serif text-lg leading-relaxed text-slate-700 italic font-medium">
                       "{decision}"
                    </p>
                  </div>
                </div>
                <div className="text-[10px] text-slate-400 tracking-[0.2em] font-bold">
                  TYPE: <span className="text-brand font-mono text-xs">{analysisType.toUpperCase()}</span>
                </div>
              </div>

              {analysisType === 'pros_cons' && <ProsConsDisplay data={result as ProsConsResult} />}
              {analysisType === 'comparison' && <ComparisonDisplay data={result as ComparisonResult} />}
              {analysisType === 'swot' && <SWOTDisplay data={result as SWOTResult} />}

              <div className="flex justify-center pt-12 border-t border-black/5">
                <button 
                  onClick={handleReset}
                  className="px-10 py-4 glass-card hover:bg-slate-50 text-xs font-black uppercase tracking-[0.3em] flex items-center gap-3"
                >
                  <RefreshCw size={14} />
                  Initiate New Session
                </button>
              </div>
            </motion.div>
          ) : error ? (
            <motion.div 
              key="error"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-md mx-auto text-center py-20"
            >
              <div className="w-20 h-20 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <AlertTriangle size={32} />
              </div>
              <h2 className="serif text-2xl font-bold mb-2">Analysis Interrupted</h2>
              <p className="text-slate-500 mb-8 font-light">{error}</p>
              <button 
                onClick={handleAnalyze} 
                className="bg-fg-dark text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-black transition-all"
              >
                Retry Analysis
              </button>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </main>

      <footer className="border-t border-black/5 py-12 bg-white">
        <div className="max-w-6xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-8 opacity-60">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <span className="serif text-xl text-brand italic">The Tiebreaker</span>
            <span className="text-[10px] uppercase tracking-widest font-light text-slate-400">Strategic Intelligence Agency</span>
          </div>
          <p className="text-[10px] uppercase tracking-widest font-light text-center text-slate-400">
            Decisiveness is the ultimate competitive advantage. &copy; 2026
          </p>
          <div className="flex gap-6">
            <div className="w-8 h-8 rounded-full border border-black/5 flex items-center justify-center cursor-pointer hover:border-brand hover:text-brand transition-all">
              <Brain size={14} />
            </div>
            <div className="w-8 h-8 rounded-full border border-black/5 flex items-center justify-center cursor-pointer hover:border-brand hover:text-brand transition-all">
              <Zap size={14} />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ProsConsDisplay({ data }: { data: ProsConsResult }) {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass-card overflow-hidden group hover:border-emerald-100 bg-white shadow-md shadow-emerald-900/5">
          <div className="bg-emerald-50/30 px-6 py-4 border-b border-emerald-50 flex items-center justify-between">
            <h3 className="text-[10px] uppercase tracking-[0.3em] text-emerald-600 font-bold">Strategic Benefits</h3>
            <PlusCircle className="text-emerald-400" size={16} />
          </div>
          <div className="p-8 space-y-6">
            {data.pros.map((pro, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-4 items-start"
              >
                <div className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 bg-emerald-400 rounded-full " />
                <p className="text-slate-600 text-sm leading-relaxed font-light">{pro}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="glass-card overflow-hidden group hover:border-rose-100 bg-white shadow-md shadow-rose-900/5">
          <div className="bg-rose-50/30 px-6 py-4 border-b border-rose-50 flex items-center justify-between">
            <h3 className="text-[10px] uppercase tracking-[0.3em] text-rose-600 font-bold">Identified Risks</h3>
            <MinusCircle className="text-rose-400" size={16} />
          </div>
          <div className="p-8 space-y-6">
            {data.cons.map((con, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-4 items-start"
              >
                <div className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 bg-rose-400 rounded-full" />
                <p className="text-slate-600 text-sm leading-relaxed font-light italic">{con}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="glass-card p-10 relative overflow-hidden border-brand-muted/20 bg-white shadow-xl shadow-brand/5">
        <div className="absolute right-0 top-0 w-64 h-64 bg-brand/5 blur-[80px] rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="flex items-center gap-4 mb-6">
          <div className="w-10 h-10 rounded-full border border-brand flex items-center justify-center">
            <span className="serif text-brand text-lg italic font-bold">i</span>
          </div>
          <h3 className="text-[10px] uppercase tracking-[0.3em] text-brand font-black">Executive Summary</h3>
        </div>
        <p className="serif text-3xl text-fg-dark leading-relaxed italic relative z-10 max-w-4xl tracking-tight">
          "{data.summary}"
        </p>
      </div>
    </div>
  );
}

function ComparisonDisplay({ data }: { data: ComparisonResult }) {
  const allFeatures = Array.from(new Set(data.options.flatMap(o => Object.keys(o.features))));
  
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <div className="glass-card overflow-hidden bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="p-8 text-[10px] uppercase tracking-[0.3em] text-slate-400 font-bold border-b border-black/5">Strategic Factor</th>
                {data.options.map((opt, i) => (
                  <th key={i} className="p-8 border-b border-black/5">
                    <span className="serif text-2xl italic text-brand font-bold">{opt.name}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {allFeatures.map((feature, i) => (
                <tr key={i} className="group hover:bg-slate-50/30 transition-colors">
                  <td className="p-8 border-b border-black/5 font-bold uppercase tracking-widest text-slate-500 text-[10px]">{feature}</td>
                  {data.options.map((opt, j) => (
                    <td key={j} className="p-8 border-b border-black/5 text-sm font-light text-slate-700 italic">
                      {typeof opt.features[feature] === 'boolean' ? (
                        opt.features[feature] ? <div className="w-2.5 h-2.5 bg-brand rounded-full shadow-[0_0_10px_rgba(197,160,89,0.3)]" /> : <div className="w-2.5 h-2.5 bg-slate-100 rounded-full" />
                      ) : (
                        opt.features[feature]
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="glass-card p-10 bg-fg-dark text-white flex flex-col md:flex-row items-center gap-12 group border-none shadow-2xl">
        <div className="bg-white/10 p-8 rounded-2xl flex-shrink-0 group-hover:rotate-6 transition-transform">
          <Trophy size={64} strokeWidth={1} className="text-brand" />
        </div>
        <div className="space-y-4">
          <span className="text-[10px] uppercase tracking-[0.4em] font-black opacity-40">Primary Recommendation</span>
          <h4 className="serif text-5xl italic text-brand">{data.winningOption}</h4>
          <p className="font-light leading-relaxed max-w-2xl opacity-80 text-lg italic text-slate-200">
            {data.justification}
          </p>
        </div>
      </div>
    </div>
  );
}

function SWOTDisplay({ data }: { data: SWOTResult }) {
  const quadrants = [
    { title: 'Strengths', items: data.strengths, icon: Zap, color: 'text-emerald-500' },
    { title: 'Weaknesses', items: data.weaknesses, icon: AlertTriangle, color: 'text-rose-500' },
    { title: 'Opportunities', items: data.opportunities, icon: Lightbulb, color: 'text-amber-500' },
    { title: 'Threats', items: data.threats, icon: Target, color: 'text-brand' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {quadrants.map((q, i) => (
          <div 
            key={i} 
            className="glass-card p-8 group hover:bg-slate-50/50 bg-white shadow-sm"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <q.icon size={18} className={`${q.color} opacity-60 group-hover:opacity-100 transition-opacity`} />
                <h3 className="serif text-2xl italic text-fg-dark font-bold">{q.title}</h3>
              </div>
              <span className="text-4xl font-display font-black text-black/[0.03] group-hover:text-black/[0.06] transition-colors">
                0{i + 1}
              </span>
            </div>
            <ul className="space-y-4">
              {q.items.map((item, idx) => (
                <li key={idx} className="flex gap-3 items-start text-sm text-slate-600 font-light leading-relaxed italic">
                  <div className="mt-2 flex-shrink-0 w-1.5 h-[1px] bg-brand/40" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="glass-card p-10 border-brand-muted/30 bg-white shadow-lg overflow-hidden relative">
        <div className="absolute left-0 top-0 w-1 h-full bg-brand" />
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1.5 h-1.5 bg-brand rounded-full " />
          <h3 className="text-[10px] uppercase tracking-[0.4em] text-slate-400 font-black">Strategic Advisory</h3>
        </div>
        <p className="serif text-4xl font-light text-fg-dark leading-tight italic tracking-tighter">
          "{data.strategicAdvice}"
        </p>
      </div>
    </div>
  );
}
