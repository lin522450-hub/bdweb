
import React, { useState, useEffect } from 'react';
import { Company, DevelopmentStatus } from './types';
import { NAVIGATION } from './constants';
import Dashboard from './components/Dashboard';
import CompanyList from './components/CompanyList';
import CompanyDetail from './components/CompanyDetail';
import CompanyForm from './components/CompanyForm';
import { Building2, Search, Bell, User as UserIcon } from 'lucide-react';

const INITIAL_COMPANIES: Company[] = [
  {
    id: '1',
    name: '台積電 (TSMC)',
    industry: '製造業',
    phone: '03-5636688',
    hrContact: '王小姐',
    status: DevelopmentStatus.NEGOTIATING,
    logs: [
      { id: '101', date: '2023-10-25', note: '電話初步洽談，對方對校園徵才方案感興趣。', type: 'call' },
      { id: '102', date: '2023-11-02', note: '寄送報價單。', type: 'email' }
    ],
    address: '新竹科學園區力行六路8號',
    createdAt: '2023-10-01',
    updatedAt: '2023-11-02'
  },
  {
    id: '2',
    name: '國泰世華銀行',
    industry: '金融保險',
    phone: '02-23456789',
    hrContact: '李經理',
    status: DevelopmentStatus.CONTACTED,
    logs: [],
    address: '台北市信義區',
    createdAt: '2023-11-10',
    updatedAt: '2023-11-10'
  },
  {
    id: '3',
    name: '富邦媒體科技 (momo)',
    industry: '零售電商',
    phone: '02-85127148',
    hrContact: 'HR 團隊',
    status: DevelopmentStatus.CONTRACTED,
    logs: [{ id: '103', date: '2023-09-15', note: '完成簽約，開始執行年度開發計畫。', type: 'meeting' }],
    address: '台北市內湖區',
    createdAt: '2023-09-01',
    updatedAt: '2023-09-15'
  }
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [companies, setCompanies] = useState<Company[]>(() => {
    const saved = localStorage.getItem('bizdev_companies');
    return saved ? JSON.parse(saved) : INITIAL_COMPANIES;
  });
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    localStorage.setItem('bizdev_companies', JSON.stringify(companies));
  }, [companies]);

  const handleUpdateCompany = (updated: Company) => {
    setCompanies(prev => prev.map(c => c.id === updated.id ? updated : c));
    setSelectedCompany(updated);
  };

  const handleAddCompany = (data: any) => {
    const newCompany: Company = {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toLocaleDateString(),
      updatedAt: new Date().toLocaleDateString(),
      logs: []
    };
    setCompanies([newCompany, ...companies]);
    setIsAdding(false);
  };

  return (
    <div className="flex min-h-screen bg-[#f8fafc] text-slate-900 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-100 hidden md:flex flex-col fixed h-full z-20">
        <div className="p-8 flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
            <Building2 className="text-white" size={24} />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-800">BizDev Hub</h1>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          {NAVIGATION.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3.5 rounded-2xl text-sm font-semibold transition-all ${
                activeTab === item.id 
                  ? 'bg-blue-50 text-blue-600 shadow-sm ring-1 ring-blue-100' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
              }`}
            >
              <span className={activeTab === item.id ? 'text-blue-600' : 'text-slate-400'}>
                {item.icon}
              </span>
              <span>{item.name}</span>
            </button>
          ))}
        </nav>

        <div className="p-6 mt-auto">
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
            <p className="text-xs font-bold text-slate-400 uppercase mb-2">用戶帳號</p>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center">
                <UserIcon size={16} className="text-slate-500" />
              </div>
              <div className="text-xs">
                <p className="font-bold text-slate-700">開發專員</p>
                <p className="text-slate-500">BD Department</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 min-h-screen p-4 md:p-8 lg:p-12 transition-all">
        {/* Top Header */}
        <header className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-bold text-slate-800">
              {NAVIGATION.find(n => n.id === activeTab)?.name}
            </h2>
            <p className="text-slate-500 mt-1">
              {activeTab === 'dashboard' ? '歡迎回來，這是今天的開發動態摘要。' : '管理您的潛在客戶與合作夥伴。'}
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <button className="p-2.5 bg-white rounded-xl shadow-sm border border-slate-100 text-slate-400 hover:text-blue-600 transition-colors">
              <Search size={20} />
            </button>
            <button className="p-2.5 bg-white rounded-xl shadow-sm border border-slate-100 text-slate-400 hover:text-blue-600 transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>
        </header>

        {/* Tab Content */}
        {activeTab === 'dashboard' ? (
          <Dashboard companies={companies} />
        ) : (
          <CompanyList 
            companies={companies} 
            onSelect={setSelectedCompany} 
            onAdd={() => setIsAdding(true)}
          />
        )}

        {/* Modals */}
        {selectedCompany && (
          <CompanyDetail 
            company={selectedCompany} 
            onClose={() => setSelectedCompany(null)} 
            onUpdate={handleUpdateCompany}
          />
        )}

        {isAdding && (
          <CompanyForm 
            onSave={handleAddCompany} 
            onCancel={() => setIsAdding(false)} 
          />
        )}
      </main>
    </div>
  );
};

export default App;
