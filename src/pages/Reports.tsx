import React from 'react';
import { Layout } from '../components/Layout';
import { FileText, Download, Printer, ChevronRight, PieChart as PieIcon, BarChart3 } from 'lucide-react';
import { formatCurrency } from '../lib/utils';
import { useRecords } from '../context/RecordsContext';
import { SCHOOL_INFO } from '../constants';

export function Reports() {
  const { stats, students, payments } = useRecords();

  const handleExport = (title: string) => {
    alert(`Exporting ${title} as PDF... (Feature ready for development integration)`);
  };

  const reports = [
    { 
      title: 'Daily Collection Report', 
      description: 'Breakdown of all payments received today.',
      icon: BarChart3,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      value: payments.filter(p => p.date.startsWith(new Date().toISOString().split('T')[0])).length + ' entries'
    },
    { 
      title: 'Monthly Summary', 
      description: 'Monthly comparison of fee collections and outstanding balances.',
      icon: PieIcon,
      color: 'text-purple-600',
      bg: 'bg-purple-50',
      value: formatCurrency(stats.totalCollected)
    },
    { 
      title: 'Defaulters List', 
      description: 'List of students with outstanding balances.',
      icon: FileText,
      color: 'text-red-600',
      bg: 'bg-red-50',
      value: students.filter(s => s.balance > 0).length + ' students'
    },
  ];

  const totalRequired = stats.totalCollected + stats.totalOutstanding;
  const collectionPercentage = totalRequired > 0 ? ((stats.totalCollected / totalRequired) * 100).toFixed(1) : 0;

  return (
    <Layout title="System Reports">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {reports.map((report) => (
          <div key={report.title} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer">
            <div className={`${report.bg} ${report.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform`}>
              <report.icon size={28} />
            </div>
            <div className="flex justify-between items-start mb-2">
               <h3 className="text-xl font-bold text-slate-900">{report.title}</h3>
               <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{report.value}</span>
            </div>
            <p className="text-sm text-slate-500 mb-8 leading-relaxed">{report.description}</p>
            <div className="flex items-center justify-between pt-6 border-t border-slate-100">
              <button 
                onClick={() => handleExport(report.title)}
                className="flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-700"
              >
                Generate <ChevronRight size={16} />
              </button>
              <div className="flex gap-2">
                <button 
                  onClick={() => handleExport(report.title)}
                  className="p-2 text-slate-400 hover:border-slate-300 border border-transparent rounded-lg transition-all"
                >
                  <Download size={18} />
                </button>
                <button 
                  onClick={() => window.print()}
                  className="p-2 text-slate-400 hover:border-slate-300 border border-transparent rounded-lg transition-all"
                >
                  <Printer size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 rounded-[2.5rem] p-12 text-white overflow-hidden relative">
        <div className="relative z-10 max-w-2xl">
          <h3 className="text-3xl font-bold mb-4">Academic Year Session Summary</h3>
          <p className="text-slate-400 mb-8 leading-relaxed">
            {SCHOOL_INFO.name} has achieved {collectionPercentage}% of its collection target for the current session. 
            There are {students.filter(s => s.balance > 0).length} students with active balances.
          </p>
          <div className="flex flex-wrap gap-12">
            <div>
              <p className="text-slate-400 text-sm mb-1 uppercase tracking-widest font-bold">Projected Revenue</p>
              <p className="text-2xl font-bold">{formatCurrency(totalRequired)}</p>
            </div>
            <div className="hidden sm:block w-px bg-slate-800" />
            <div>
              <p className="text-slate-400 text-sm mb-1 uppercase tracking-widest font-bold">Total Collected</p>
              <p className="text-2xl font-bold text-emerald-400">{formatCurrency(stats.totalCollected)}</p>
            </div>
            <div className="hidden sm:block w-px bg-slate-800" />
            <div>
              <p className="text-slate-400 text-sm mb-1 uppercase tracking-widest font-bold">Outstanding</p>
              <p className="text-2xl font-bold text-amber-400">{formatCurrency(stats.totalOutstanding)}</p>
            </div>
          </div>
        </div>
        
        {/* Abstract background elements */}
        <div className="absolute -right-20 -top-20 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 right-12 -translate-y-1/2">
           <BarChart3 size={240} className="text-white/5 rotate-12" />
        </div>
      </div>
    </Layout>
  );
}
