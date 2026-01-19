
import React, { useState, useCallback } from 'react';
import { Printer, FileText, Trash2, Send, Loader2, Sparkles, ChevronRight } from 'lucide-react';
import Receipt from './components/Receipt';
import { generatePosSummary } from './services/geminiService';
import { SummaryData, AppStatus } from './types';

const App: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [summary, setSummary] = useState<SummaryData | null>(null);
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<SummaryData[]>([]);

  const handleGenerate = async () => {
    if (!inputText.trim()) return;

    setStatus(AppStatus.LOADING);
    setError(null);

    try {
      const result = await generatePosSummary(inputText);
      setSummary(result);
      setHistory(prev => [result, ...prev].slice(0, 5));
      setStatus(AppStatus.SUCCESS);
    } catch (err) {
      console.error(err);
      setError('Failed to generate summary. Please try again.');
      setStatus(AppStatus.ERROR);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleClear = () => {
    setInputText('');
    setSummary(null);
    setStatus(AppStatus.IDLE);
    setError(null);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50">
      {/* Sidebar - Control Panel */}
      <div className="w-full lg:w-1/2 p-4 md:p-8 flex flex-col gap-6 max-h-screen overflow-y-auto border-b lg:border-b-0 lg:border-r border-slate-200">
        <header className="flex items-center gap-3 mb-4">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <Printer className="text-white" size={24} />
          </div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">POS Summary Print</h1>
        </header>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
          <label className="block text-sm font-medium text-slate-700 flex items-center gap-2">
            <FileText size={16} className="text-indigo-500" />
            Input Text to Summarize
          </label>
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Paste your long text, meeting notes, or article here..."
            className="w-full h-48 md:h-64 p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all resize-none text-slate-700 placeholder:text-slate-400"
          />
          
          <div className="flex gap-3">
            <button
              onClick={handleGenerate}
              disabled={status === AppStatus.LOADING || !inputText.trim()}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-semibold transition-all shadow-md ${
                status === AppStatus.LOADING || !inputText.trim()
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95'
              }`}
            >
              {status === AppStatus.LOADING ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <Sparkles size={18} />
              )}
              {status === AppStatus.LOADING ? 'Thinking...' : 'Summarize'}
            </button>
            
            <button
              onClick={handleClear}
              className="p-3 rounded-xl border border-slate-200 text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all active:scale-95"
              title="Clear all"
            >
              <Trash2 size={20} />
            </button>
          </div>
        </div>

        {error && (
          <div className="p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm animate-pulse">
            {error}
          </div>
        )}

        {/* Recent History */}
        {history.length > 0 && (
          <div className="mt-4">
            <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Recent Summaries</h2>
            <div className="space-y-2">
              {history.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => setSummary(item)}
                  className="w-full flex items-center justify-between p-3 bg-white border border-slate-100 rounded-xl hover:border-indigo-200 hover:shadow-sm transition-all group"
                >
                  <div className="flex items-center gap-3 text-left">
                    <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-500 transition-colors">
                      <FileText size={14} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-700 truncate w-40 sm:w-64">{item.title}</p>
                      <p className="text-[10px] text-slate-400">{item.timestamp}</p>
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-slate-300 group-hover:text-indigo-400" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Preview Section */}
      <div className="flex-1 bg-slate-100 p-4 md:p-8 flex flex-col items-center justify-start gap-6 overflow-y-auto">
        <div className="w-full max-w-[80mm] flex justify-between items-center mb-2">
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Print Preview</h2>
          {summary && (
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-slate-800 transition-all shadow-lg active:scale-95"
            >
              <Printer size={16} />
              PRINT RECEIPT
            </button>
          )}
        </div>

        {summary ? (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
             <Receipt id="receipt-to-print" data={summary} />
          </div>
        ) : (
          <div className="w-full max-w-[80mm] h-[400px] border-2 border-dashed border-slate-300 rounded-2xl flex flex-col items-center justify-center text-slate-400 gap-3">
            <div className="bg-slate-200 p-4 rounded-full">
              <Printer size={32} />
            </div>
            <p className="text-sm font-medium">Summary will appear here</p>
          </div>
        )}

        <div className="text-center text-[10px] text-slate-400 max-w-xs mt-4">
          Note: For best results on a real thermal printer, ensure margins are set to "None" in the print dialog.
        </div>
      </div>
    </div>
  );
};

export default App;
