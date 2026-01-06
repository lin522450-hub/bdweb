
import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { Company, DevelopmentStatus } from '../types';
import { Building2, Users, CheckCircle2, TrendingUp } from 'lucide-react';

interface DashboardProps {
  companies: Company[];
}

const COLORS = ['#94a3b8', '#3b82f6', '#eab308', '#22c55e', '#ef4444'];

const Dashboard: React.FC<DashboardProps> = ({ companies }) => {
  const statusStats = useMemo(() => {
    const counts: Record<string, number> = {};
    Object.values(DevelopmentStatus).forEach(s => counts[s] = 0);
    companies.forEach(c => counts[c.status]++);
    return Object.keys(counts).map(key => ({ name: key, value: counts[key] }));
  }, [companies]);

  const industryStats = useMemo(() => {
    const counts: Record<string, number> = {};
    companies.forEach(c => {
      counts[c.industry] = (counts[c.industry] || 0) + 1;
    });
    return Object.keys(counts).map(key => ({ name: key, count: counts[key] }));
  }, [companies]);

  const kpis = [
    { label: '總開發公司', value: companies.length, icon: <Building2 className="text-blue-500" />, bg: 'bg-blue-50' },
    { label: '正在洽談中', value: companies.filter(c => c.status === DevelopmentStatus.NEGOTIATING).length, icon: <TrendingUp className="text-yellow-500" />, bg: 'bg-yellow-50' },
    { label: '已成功簽約', value: companies.filter(c => c.status === DevelopmentStatus.CONTRACTED).length, icon: <CheckCircle2 className="text-green-500" />, bg: 'bg-green-50' },
    { label: 'HR 聯絡窗口數', value: companies.filter(c => c.hrContact).length, icon: <Users className="text-purple-500" />, bg: 'bg-purple-50' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, idx) => (
          <div key={idx} className={`p-6 rounded-2xl shadow-sm border border-white ${kpi.bg} flex items-center space-x-4`}>
            <div className="p-3 bg-white rounded-xl shadow-sm">
              {kpi.icon}
            </div>
            <div>
              <p className="text-sm text-gray-600 font-medium">{kpi.label}</p>
              <p className="text-2xl font-bold text-gray-900">{kpi.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold mb-6 text-gray-800">開發進度分佈</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusStats}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold mb-6 text-gray-800">產業分類概況</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={industryStats}>
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip cursor={{ fill: '#f1f5f9' }} />
                <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
