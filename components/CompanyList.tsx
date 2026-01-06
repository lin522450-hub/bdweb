
import React, { useState } from 'react';
import { Company, DevelopmentStatus } from '../types';
import { Search, Filter, MoreHorizontal, Phone, User, ChevronRight } from 'lucide-react';
import { STATUS_COLORS } from '../constants';

interface CompanyListProps {
  companies: Company[];
  onSelect: (company: Company) => void;
  onAdd: () => void;
}

const CompanyList: React.FC<CompanyListProps> = ({ companies, onSelect, onAdd }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filteredCompanies = companies.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          c.industry.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || c.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-4 border-b border-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex-1 flex items-center bg-gray-50 px-4 py-2 rounded-xl border border-gray-100">
          <Search size={18} className="text-gray-400 mr-2" />
          <input
            type="text"
            placeholder="搜尋公司名稱或產業..."
            className="bg-transparent border-none focus:outline-none w-full text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center space-x-3">
          <select
            className="text-sm bg-white border border-gray-200 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">所有狀態</option>
            {Object.values(DevelopmentStatus).map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <button
            onClick={onAdd}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all"
          >
            + 新增公司
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-xs font-semibold text-gray-500 uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4">公司資訊</th>
              <th className="px-6 py-4">產業分類</th>
              <th className="px-6 py-4">聯絡資訊</th>
              <th className="px-6 py-4">開發進度</th>
              <th className="px-6 py-4 text-right">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filteredCompanies.map(company => (
              <tr 
                key={company.id} 
                className="hover:bg-gray-50/50 cursor-pointer transition-colors"
                onClick={() => onSelect(company)}
              >
                <td className="px-6 py-4">
                  <div className="font-semibold text-gray-900">{company.name}</div>
                  <div className="text-xs text-gray-500 mt-1">最後更新: {company.updatedAt}</div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  <span className="bg-gray-100 px-2 py-1 rounded text-xs">{company.industry}</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center text-sm text-gray-600 mb-1">
                    <User size={14} className="mr-1.5 opacity-60" /> {company.hrContact || '未填寫'}
                  </div>
                  <div className="flex items-center text-xs text-gray-400">
                    <Phone size={14} className="mr-1.5 opacity-60" /> {company.phone}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${STATUS_COLORS[company.status]}`}>
                    {company.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors">
                    <ChevronRight size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredCompanies.length === 0 && (
          <div className="p-20 text-center text-gray-500">
            找不到符合條件的公司名單。
          </div>
        )}
      </div>
    </div>
  );
};

export default CompanyList;
