import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { Plus, Search, Calendar, Landmark, Smartphone, Receipt, ArrowUpRight } from 'lucide-react';
import { formatCurrency, cn } from '../lib/utils';
import { Payment } from '../types';
import { ReceiptModal } from '../components/ReceiptModal';
import { PaymentModal } from '../components/PaymentModal';
import { useRecords } from '../context/RecordsContext';

export function Payments() {
  const { payments } = useRecords();
  const [showModal, setShowModal] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPayments = payments.filter(payment => 
    payment.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    payment.reference.toLowerCase().includes(searchQuery.toLowerCase()) ||
    payment.studentId.includes(searchQuery)
  );

  const today = new Date().toISOString().split('T')[0];
  const todayCollections = payments
    .filter(p => p.date.startsWith(today))
    .reduce((sum, p) => sum + p.amount, 0);

  const mobileCollections = payments
    .filter(p => p.method.includes('Money') || p.method === 'Mpamba')
    .reduce((sum, p) => sum + p.amount, 0);

  const bankCollections = payments
    .filter(p => p.method.includes('Bank'))
    .reduce((sum, p) => sum + p.amount, 0);

  return (
    <Layout title="Fee Payments">
      <div className="flex flex-col gap-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-2xl text-white shadow-xl shadow-blue-500/20">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-white/20 p-2.5 rounded-xl">
                <ArrowUpRight size={20} />
              </div>
              <span className="text-[10px] uppercase font-bold tracking-widest bg-emerald-400 text-emerald-900 px-2 py-0.5 rounded-full">Live</span>
            </div>
            <p className="text-blue-100 text-sm font-medium mb-1">Today's Collections</p>
            <h3 className="text-3xl font-bold">{formatCurrency(todayCollections)}</h3>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-6">
            <div className="bg-orange-100 text-orange-600 p-4 rounded-2xl">
              <Smartphone size={28} />
            </div>
            <div>
              <p className="text-slate-500 text-sm font-medium mb-1">Mobile Money</p>
              <h3 className="text-2xl font-bold text-slate-900">{formatCurrency(mobileCollections)}</h3>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-6">
            <div className="bg-blue-100 text-blue-600 p-4 rounded-2xl">
              <Landmark size={28} />
            </div>
            <div>
              <p className="text-slate-500 text-sm font-medium mb-1">Bank Transfers</p>
              <h3 className="text-2xl font-bold text-slate-900">{formatCurrency(bankCollections)}</h3>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search transactions..." 
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm w-80 focus:ring-4 focus:ring-blue-50 focus:border-blue-500 transition-all outline-none"
              />
            </div>
          </div>

          <button 
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 px-6 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 shadow-lg transition-all active:scale-95"
          >
            <Plus size={18} />
            Record Payment
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Transaction Date</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Student Name</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Method</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Reference</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest text-right">Amount</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPayments.length > 0 ? filteredPayments.map((payment) => (
                <tr key={payment.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Calendar size={14} className="text-slate-400" />
                      {new Date(payment.date).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-slate-900">{payment.studentName}</p>
                    <p className="text-[10px] font-medium text-slate-400 uppercase tracking-tighter">ID: #{payment.studentId}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className={cn(
                        "p-1.5 rounded-lg",
                        payment.method.includes('Money') || payment.method === 'Mpamba' ? "bg-orange-100 text-orange-600" : "bg-blue-100 text-blue-600"
                      )}>
                        {payment.method.includes('Money') || payment.method === 'Mpamba' ? <Smartphone size={14} /> : <Landmark size={14} />}
                      </div>
                      <span className="text-sm font-medium text-slate-700">{payment.method}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <code className="text-xs font-mono bg-slate-100 px-2 py-1 rounded text-slate-600">{payment.reference}</code>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-sm font-bold text-slate-900">{formatCurrency(payment.amount)}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => setSelectedPayment(payment)}
                      className="inline-flex items-center gap-2 px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-50 hover:text-blue-600 hover:border-blue-200 transition-all font-sans"
                    >
                      <Receipt size={14} />
                      Receipt
                    </button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-500 font-medium italic">
                    No transactions found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <PaymentModal onClose={() => setShowModal(false)} />
      )}

      {selectedPayment && (
        <ReceiptModal 
          payment={selectedPayment} 
          onClose={() => setSelectedPayment(null)} 
        />
      )}
    </Layout>
  );
}
