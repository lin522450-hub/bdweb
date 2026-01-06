
import React, { useState } from 'react';
import { Company, InsightsData, ActivityLog, DevelopmentStatus } from '../types';
import { Phone, User, Globe, MessageSquare, History, Briefcase, ExternalLink, Loader2, ArrowLeft, Send, Sparkles } from 'lucide-react';
import { getCompanyInsights } from '../services/geminiService';
import { STATUS_COLORS } from '../constants';

interface CompanyDetailProps {
  company: Company;
  onClose: () => void;
  onUpdate: (updated: Company) => void;
}

const CompanyDetail: React.FC<CompanyDetailProps> = ({ company, onClose, onUpdate }) => {
  const [insights, setInsights] = useState<InsightsData | null>(null);
  const [loadingInsights, setLoadingInsights] = useState(false);
  const [newNote, setNewNote] = useState('');
  const [error, setError] = useState<string | null>(null);

  const fetchInsights = async () => {
    setLoadingInsights(true);
    setError(null);
    try {
      const data = await getCompanyInsights(company.name);
      setInsights(data);
    } catch (err: any) {
      setError(err.message || "獲取數據失敗");
    } finally {
      setLoadingInsights(false);
    }
  };

  const handleAddLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;

    const log: ActivityLog = {
      id: crypto.randomUUID(),
      date: new Date().toLocaleDateString('zh-TW'),
      note: newNote,
      type: 'meeting'
    };

    const updated: Company = {
      ...company,
      logs: [log, ...company.logs],
      updatedAt: new Date().toLocaleDateString('zh-TW')
    };
    onUpdate(updated);
    setNewNote('');
  };

  const handleStatusChange = (status: DevelopmentStatus) => {
    onUpdate({ ...company, status, updatedAt: new Date().toLocaleDateString('zh-TW') });
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-50 flex items-center justify-center p-4 transition-all animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-6xl h-full max-h-[92vh] rounded-[2rem] shadow-2xl overflow-hidden flex flex-col border border-white/20">
        
        {/* Header */}
        <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-white/80 backdrop-blur-sm sticky top-0 z-10">
          <div className="flex items-center space-x-6">
            <button 
              onClick={onClose} 
              className="group p-2.5 hover:bg-slate-100 rounded-2xl transition-all active:scale-95"
              aria-label="返回清單"
            >
              <ArrowLeft size={22} className="text-slate-600 group-hover:-translate-x-1 transition-transform" />
            </button>
            <div>
              <div className="flex items-center space-x-3">
                <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">{company.name}</h2>
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm ${STATUS_COLORS[company.status]}`}>
                  {company.status}
                </span>
              </div>
              <p className="text-sm text-slate-400 mt-0.5 font-medium">{company.industry} • 最後更新: {company.updatedAt}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <select
              className="text-sm font-semibold text-slate-700 bg-slate-50 border-0 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500/20 cursor-pointer outline-none transition-all"
              value={company.status}
              onChange={(e) => handleStatusChange(e.target.value as DevelopmentStatus)}
            >
              {Object.values(DevelopmentStatus).map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <button 
              onClick={onClose} 
              className="bg-slate-900 text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-slate-200 hover:bg-slate-800 transition-all active:scale-95"
            >
              完成
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto bg-[#fcfdfe] p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Column: Details & Logs */}
            <div className="lg:col-span-8 space-y-8">
              {/* Contact Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                    <User size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">HR 窗口</p>
                    <p className="text-slate-900 font-bold">{company.hrContact || '尚未聯繫'}</p>
                  </div>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center space-x-4">
                  <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">聯繫電話</p>
                    <p className="text-slate-900 font-bold">{company.phone}</p>
                  </div>
                </div>
              </div>

              {/* Logs */}
              <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="px-6 py-5 border-b border-slate-50 flex items-center justify-between bg-slate-50/30">
                  <h3 className="text-lg font-bold text-slate-800 flex items-center">
                    <History size={20} className="mr-2.5 text-blue-600" /> 開發紀錄回報
                  </h3>
                </div>
                <div className="p-6">
                  <form onSubmit={handleAddLog} className="mb-8 relative group">
                    <textarea
                      placeholder="請輸入本次拜訪或通話的詳細進度..."
                      className="w-full bg-slate-50/50 border border-slate-100 rounded-2xl p-5 text-sm focus:ring-4 focus:ring-blue-500/10 focus:bg-white transition-all outline-none min-h-[120px] resize-none"
                      value={newNote}
                      onChange={(e) => setNewNote(e.target.value)}
                    />
                    <button 
                      type="submit"
                      disabled={!newNote.trim()}
                      className="absolute bottom-4 right-4 bg-blue-600 text-white p-2.5 rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 disabled:opacity-30 disabled:shadow-none active:scale-90"
                    >
                      <Send size={18} />
                    </button>
                  </form>

                  <div className="space-y-6">
                    {company.logs.map((log, idx) => (
                      <div key={log.id} className="relative pl-8 group">
                        {idx !== company.logs.length - 1 && (
                          <div className="absolute left-[11px] top-6 bottom-0 w-[2px] bg-slate-100"></div>
                        )}
                        <div className="absolute left-0 top-1 w-6 h-6 bg-white border-4 border-blue-500 rounded-full z-10"></div>
                        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm group-hover:border-blue-100 transition-colors">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[10px] font-extrabold text-blue-600 uppercase tracking-tighter bg-blue-50 px-2 py-0.5 rounded">
                              {log.type === 'meeting' ? '會議/拜訪' : log.type}
                            </span>
                            <span className="text-[11px] font-medium text-slate-400">{log.date}</span>
                          </div>
                          <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">{log.note}</p>
                        </div>
                      </div>
                    ))}
                    {company.logs.length === 0 && (
                      <div className="text-center py-12">
                        <MessageSquare size={48} className="mx-auto text-slate-100 mb-3" />
                        <p className="text-slate-400 text-sm font-medium">尚無開發紀錄，開始您的第一次聯繫吧！</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: AI Insights */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-gradient-to-br from-indigo-600 to-blue-700 p-6 rounded-[2rem] text-white shadow-xl shadow-blue-100 relative overflow-hidden group">
                <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-bold flex items-center">
                      <Sparkles size={20} className="mr-2" /> 實時 104 探測
                    </h3>
                    {!insights && !loadingInsights && (
                      <button 
                        onClick={fetchInsights}
                        className="bg-white/20 backdrop-blur-md text-white px-4 py-1.5 rounded-full text-xs font-bold hover:bg-white/30 transition-all border border-white/20 active:scale-95"
                      >
                        掃描職缺
                      </button>
                    )}
                  </div>

                  {loadingInsights ? (
                    <div className="flex flex-col items-center justify-center py-12">
                      <Loader2 className="animate-spin mb-4" size={32} />
                      <p className="text-sm font-medium animate-pulse">Gemini 正在檢索 104 資料庫...</p>
                    </div>
                  ) : error ? (
                    <div className="bg-red-500/20 p-4 rounded-xl border border-red-500/30 text-sm">
                      {error}
                      <button onClick={fetchInsights} className="block mt-2 font-bold underline">重試</button>
                    </div>
                  ) : insights ? (
                    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
                      <div className="bg-white/10 p-4 rounded-2xl border border-white/10">
                        <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/60 mb-2">招聘趨勢摘要</h4>
                        <p className="text-sm leading-relaxed text-indigo-50">{insights.summary}</p>
                      </div>

                      <div className="space-y-3">
                        <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/60">關鍵招募職缺</h4>
                        {insights.vacancies.slice(0, 4).map((job, i) => (
                          <a 
                            key={i} 
                            href={job.link} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex flex-col p-3 bg-white/10 rounded-xl border border-white/5 hover:bg-white/20 transition-all group"
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm font-bold truncate pr-2">{job.title}</span>
                              <ExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                            </div>
                            <div className="flex justify-between items-center text-[10px] text-indigo-200">
                              <span>{job.location}</span>
                              <span className="font-bold text-white">{job.salary}</span>
                            </div>
                          </a>
                        ))}
                      </div>

                      <div className="pt-4 border-t border-white/10">
                        <p className="text-[10px] text-white/40 mb-2 italic">Grounding 驗證來源：</p>
                        <div className="flex flex-wrap gap-2">
                          {insights.sources.slice(0, 2).map((s, i) => (
                            <a 
                              key={i} 
                              href={s.web.uri} 
                              target="_blank" 
                              className="text-[10px] bg-white/5 px-2 py-1 rounded-md hover:text-white transition-colors truncate max-w-[150px]"
                            >
                              {s.title}
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="py-12 text-center opacity-60">
                      <Globe size={48} className="mx-auto mb-4" />
                      <p className="text-sm font-medium">尚未進行 AI 偵測<br/>點擊上方按鈕獲取最新情資</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Tips Section */}
              <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
                <h4 className="text-sm font-bold text-slate-800 mb-4 flex items-center">
                  <Briefcase size={18} className="mr-2 text-indigo-600" /> 開發小撇步
                </h4>
                <ul className="space-y-3 text-xs text-slate-500 leading-relaxed">
                  <li className="flex items-start">
                    <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                    觀察 104 職缺數量，若近期大增，代表公司處於擴張期，是洽談的最佳時機。
                  </li>
                  <li className="flex items-start">
                    <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                    針對職缺列表中的技術棧，準備對應的解決方案。
                  </li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyDetail;
