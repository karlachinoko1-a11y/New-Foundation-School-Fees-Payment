import React from 'react';
import { Printer, X, Download, Receipt } from 'lucide-react';
import { SCHOOL_INFO } from '../constants';
import { formatCurrency } from '../lib/utils';
import { Payment } from '../types';

interface ReceiptModalProps {
  payment: Payment;
  onClose: () => void;
}

import { motion, AnimatePresence } from 'motion/react';

export function ReceiptModal({ payment, onClose }: ReceiptModalProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white relative z-10">
          <h3 className="text-lg font-bold text-slate-900">Payment Receipt</h3>
          <div className="flex items-center gap-2">
            <button onClick={handlePrint} className="p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all">
              <Printer size={20} />
            </button>
            <button className="p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all">
              <Download size={20} />
            </button>
            <button onClick={onClose} className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all">
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-12 bg-slate-50" id="receipt-content">
          <div className="bg-white p-12 shadow-sm border border-slate-200 mx-auto w-[210mm] min-h-[148mm] relative overflow-hidden">
            {/* Watermark Decor */}
            <div className="absolute -right-16 -top-16 w-64 h-64 bg-slate-50 rounded-full" />
            
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-12">
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 bg-slate-900 rounded-2xl flex items-center justify-center overflow-hidden">
                    <img src={SCHOOL_INFO.logo} alt="Logo" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tight">{SCHOOL_INFO.name}</h1>
                    <p className="text-sm font-medium text-blue-600 italic">"{SCHOOL_INFO.slogan}"</p>
                    <p className="text-xs text-slate-500 mt-1 uppercase tracking-widest font-bold">Official School Fee Receipt</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Receipt No.</p>
                  <p className="text-lg font-mono font-bold text-slate-900">#{payment.id.padStart(6, '0')}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-12 mb-12">
                <div>
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 pb-2 border-b border-slate-100">Student Details</h4>
                  <p className="text-lg font-bold text-slate-900">{payment.studentName}</p>
                  <p className="text-sm text-slate-500 font-medium">Student ID: {payment.studentId}</p>
                </div>
                <div>
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 pb-2 border-b border-slate-100">Payment Metadata</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-[10px] font-bold text-slate-500 uppercase">Date</p>
                      <p className="text-sm font-bold text-slate-900">{new Date(payment.date).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-500 uppercase">Method</p>
                      <p className="text-sm font-bold text-slate-900">{payment.method}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 rounded-2xl p-8 mb-12 border border-slate-100">
                <div className="flex justify-between items-center py-4 border-b border-slate-200">
                  <span className="text-sm font-medium text-slate-600">Payment Reference</span>
                  <span className="font-mono text-sm font-bold text-slate-900 uppercase">{payment.reference}</span>
                </div>
                <div className="flex justify-between items-center py-6">
                  <span className="text-lg font-bold text-slate-900">Total Amount Paid</span>
                  <span className="text-3xl font-black text-blue-600 tracking-tight">
                    {formatCurrency(payment.amount)}
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-end">
                <div className="max-w-[300px]">
                  <p className="text-[10px] text-slate-400 italic mb-4">
                    This is a computer-generated receipt. No signature is required. For any inquiries, please contact the finance office.
                  </p>
                  <p className="text-[10px] font-bold text-slate-900 uppercase tracking-widest">Printed on: {new Date().toLocaleString()}</p>
                </div>
                <div className="w-32 h-32 border-2 border-slate-100 rounded-2xl flex flex-col items-center justify-center p-2 text-center">
                  <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mb-2">
                    <Receipt size={24} />
                  </div>
                  <p className="text-[8px] font-bold text-slate-400 uppercase">Verification QR</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <style>
          {`
            @media print {
              body * {
                visibility: hidden;
              }
              #receipt-content, #receipt-content * {
                visibility: visible;
              }
              #receipt-content {
                position: absolute;
                left: 0;
                top: 0;
                width: 100%;
                margin: 0;
                padding: 0;
              }
            }
          `}
        </style>
      </motion.div>
    </motion.div>
  );
}
