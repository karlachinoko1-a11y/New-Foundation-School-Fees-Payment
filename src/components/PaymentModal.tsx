import React, { useState } from 'react';
import { X, Save, Wallet, Calendar, Hash, User, CreditCard } from 'lucide-react';
import { PAYMENT_METHODS } from '../constants';
import { PaymentMethod } from '../constants';
import { useRecords } from '../context/RecordsContext';
import { motion, AnimatePresence } from 'motion/react';

interface PaymentModalProps {
  onClose: () => void;
}

export function PaymentModal({ onClose }: PaymentModalProps) {
  const { addPayment, students } = useRecords();
  const [formData, setFormData] = useState({
    studentId: '',
    amount: '',
    method: 'Airtel Money' as PaymentMethod,
    reference: '',
    date: new Date().toISOString().split('T')[0],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const studentExists = students.some(s => s.id === formData.studentId);
    if (!studentExists) {
      alert('Student ID not found. Please verify the ID.');
      return;
    }

    addPayment({
      studentId: formData.studentId,
      amount: Number(formData.amount),
      method: formData.method,
      reference: formData.reference,
      date: formData.date,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-50 flex items-center justify-center p-4"
      >
        <motion.div 
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="bg-white w-full max-w-xl rounded-[2rem] shadow-2xl overflow-hidden flex flex-col"
        >
          <div className="p-8 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-black text-slate-900 leading-tight">Record Payment</h3>
              <p className="text-sm text-slate-500 font-medium">Log a new fee transaction into the system.</p>
            </div>
            <button onClick={onClose} className="p-3 bg-slate-100 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-2xl transition-all">
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            <div className="space-y-4">
              <div>
                <label className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                  <User size={12} /> Student ID
                </label>
                <input 
                  required
                  value={formData.studentId}
                  onChange={e => setFormData({...formData, studentId: e.target.value})}
                  className="w-full px-5 py-4 bg-slate-100/50 border-2 border-transparent rounded-2xl focus:border-blue-500 focus:bg-white transition-all outline-none text-slate-900 font-semibold"
                  placeholder="Enter Student ID (e.g. S001)"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                    <Wallet size={12} /> Amount (MWK)
                  </label>
                  <input 
                    required
                    type="number"
                    value={formData.amount}
                    onChange={e => setFormData({...formData, amount: e.target.value})}
                    className="w-full px-5 py-4 bg-slate-100/50 border-2 border-transparent rounded-2xl focus:border-blue-500 focus:bg-white transition-all outline-none text-slate-900 font-semibold"
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                    <CreditCard size={12} /> Payment Method
                  </label>
                  <select 
                    value={formData.method}
                    onChange={e => setFormData({...formData, method: e.target.value as PaymentMethod})}
                    className="w-full px-5 py-4 bg-slate-100/50 border-2 border-transparent rounded-2xl focus:border-blue-500 focus:bg-white transition-all outline-none text-slate-900 font-semibold appearance-none"
                  >
                    {PAYMENT_METHODS.map(m => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                    <Hash size={12} /> Transaction Reference
                  </label>
                  <input 
                    required
                    value={formData.reference}
                    onChange={e => setFormData({...formData, reference: e.target.value})}
                    className="w-full px-5 py-4 bg-slate-100/50 border-2 border-transparent rounded-2xl focus:border-blue-500 focus:bg-white transition-all outline-none text-slate-900 font-semibold"
                    placeholder="Ref #..."
                  />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                    <Calendar size={12} /> Payment Date
                  </label>
                  <input 
                    required
                    type="date"
                    value={formData.date}
                    onChange={e => setFormData({...formData, date: e.target.value})}
                    className="w-full px-5 py-4 bg-slate-100/50 border-2 border-transparent rounded-2xl focus:border-blue-500 focus:bg-white transition-all outline-none text-slate-900 font-semibold"
                  />
                </div>
              </div>
            </div>

            <div className="bg-emerald-50 p-6 rounded-3xl border-2 border-emerald-100">
               <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-500 text-white rounded-xl flex items-center justify-center shadow-lg">
                    <Save size={20} />
                  </div>
                  <div>
                     <p className="text-xs font-bold text-emerald-800 uppercase tracking-wider">Secure Transaction Recording</p>
                     <p className="text-[10px] text-emerald-600 font-medium">This payment will be immediately credited to the student's balance.</p>
                  </div>
               </div>
            </div>

            <button className="w-full py-5 bg-blue-600 text-white rounded-[1.5rem] font-bold hover:bg-blue-700 shadow-xl shadow-blue-100 transition-all active:scale-[0.98]">
              Finalize Payment Entry
            </button>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
