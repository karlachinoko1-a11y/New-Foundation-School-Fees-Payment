import React from 'react';
import { Sidebar } from './Sidebar';
import { Bell, Search, User } from 'lucide-react';
import { SCHOOL_INFO } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  title: string;
}

import { motion } from 'motion/react';

export function Layout({ children, title }: LayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />
      <main className="pl-64">
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2 className="text-xl font-bold text-slate-900">{title}</h2>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-blue-600">{SCHOOL_INFO.name}</span>
              <span className="text-[10px] text-slate-400 font-medium border-l border-slate-200 pl-2">"{SCHOOL_INFO.slogan}"</span>
            </div>
          </motion.div>

          <div className="flex items-center gap-6">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="Search anything..." 
                className="pl-10 pr-4 py-2 bg-slate-100 border-transparent rounded-full text-sm w-64 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all outline-none"
              />
            </div>
            
            <button className="h-10 w-10 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-600 transition-colors">
              <Bell size={20} />
            </button>

            <div className="h-10 w-px bg-slate-200" />

            <div className="flex items-center gap-3 pl-2">
              <div className="text-right">
                <p className="text-sm font-semibold text-slate-900">Admin User</p>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Principal</p>
              </div>
              <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700">
                <User size={20} />
              </div>
            </div>
          </div>
        </header>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-8"
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
}
