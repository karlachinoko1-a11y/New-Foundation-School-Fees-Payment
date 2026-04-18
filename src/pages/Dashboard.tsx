import React from 'react';
import { Layout } from '../components/Layout';
import { Users, DollarSign, AlertCircle, TrendingUp } from 'lucide-react';
import { formatCurrency } from '../lib/utils';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { useRecords } from '../context/RecordsContext';

export function Dashboard() {
  const { stats, payments } = useRecords();

  const dashboardStats = [
    { label: 'Total Students', value: stats.totalStudents, icon: Users, color: 'bg-blue-500', trend: '+0%' },
    { label: 'Total Collected', value: formatCurrency(stats.totalCollected), icon: DollarSign, color: 'bg-emerald-500', trend: '+0%' },
    { label: 'Outstanding', value: formatCurrency(stats.totalOutstanding), icon: AlertCircle, color: 'bg-amber-500', trend: '0%' },
    { label: 'Collection Rate', value: `${stats.totalCollected + stats.totalOutstanding > 0 ? ((stats.totalCollected / (stats.totalCollected + stats.totalOutstanding)) * 100).toFixed(0) : 0}%`, icon: TrendingUp, color: 'bg-indigo-500', trend: '+0%' },
  ];

  const methodColors: Record<string, string> = {
    'Airtel Money': '#ef4444',
    'Mpamba': '#f97316',
    'National Bank': '#3b82f6',
    'FDH Bank': '#8b5cf6'
  };

  const methodDataWithColors = stats.methodStats.map(s => ({
    ...s,
    color: methodColors[s.name] || '#64748b'
  }));

  // Aggregate monthly collections
  const monthlyData = payments.reduce((acc: any[], payment) => {
    const month = new Date(payment.date).toLocaleString('default', { month: 'short' });
    const existing = acc.find(item => item.month === month);
    if (existing) {
      existing.amount += payment.amount;
    } else {
      acc.push({ month, amount: payment.amount });
    }
    return acc;
  }, []);

  const collectionTrends = monthlyData.length > 0 ? monthlyData : [
    { month: 'No Data', amount: 0 }
  ];

  return (
    <Layout title="Dashboard Overview">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {dashboardStats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
            <div className="flex items-start justify-between mb-4">
              <div className={`${stat.color} p-3 rounded-xl text-white shadow-lg`}>
                <stat.icon size={24} />
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">{stat.label}</p>
              <h3 className="text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-slate-900 leading-none">Collection Trends</h3>
          </div>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={collectionTrends}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="amount" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-8">Payment Methods</h3>
          <div className="h-[250px] mb-8">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={methodDataWithColors}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {methodDataWithColors.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-4">
            {methodDataWithColors.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm font-medium text-slate-600">{item.name}</span>
                </div>
                <span className="text-sm font-bold text-slate-900">
                  {payments.length > 0 ? ((item.value / payments.length) * 100).toFixed(0) : 0}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
