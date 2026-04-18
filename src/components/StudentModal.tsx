import React, { useState } from 'react';
import { X, Save, User, Phone, GraduationCap } from 'lucide-react';
import { Section, FEE_STRUCTURE } from '../constants';
import { Student } from '../types';
import { useRecords } from '../context/RecordsContext';
import { motion, AnimatePresence } from 'motion/react';

interface StudentModalProps {
  student?: Student;
  onClose: () => void;
}

export function StudentModal({ student, onClose }: StudentModalProps) {
  const { addStudent, updateStudent } = useRecords();
  const [formData, setFormData] = useState({
    name: student?.name || '',
    section: student?.section || 'Infant' as Section,
    boarding: student?.boarding || false,
    parentContact: student?.parentContact || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (student) {
      updateStudent(student.id, formData);
    } else {
      addStudent(formData);
    }
    onClose();
  };

  const calculatedFee = formData.boarding ? FEE_STRUCTURE.boarding : (FEE_STRUCTURE.sections[formData.section] || 0);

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
              <h3 className="text-2xl font-black text-slate-900 leading-tight">
                {student ? 'Edit Student Details' : 'Register New Student'}
              </h3>
              <p className="text-sm text-slate-500 font-medium">Please fill in all required educational fields.</p>
            </div>
            <button onClick={onClose} className="p-3 bg-slate-100 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-2xl transition-all">
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            <div className="space-y-4">
              <div>
                <label className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                  <User size={12} /> Full Student Name
                </label>
                <input 
                  required
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full px-5 py-4 bg-slate-100/50 border-2 border-transparent rounded-2xl focus:border-blue-500 focus:bg-white transition-all outline-none text-slate-900 font-semibold" 
                  placeholder="e.g. John Peter Phiri"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                    <GraduationCap size={12} /> Section
                  </label>
                  <select 
                    value={formData.section}
                    onChange={e => setFormData({...formData, section: e.target.value as Section})}
                    className="w-full px-5 py-4 bg-slate-100/50 border-2 border-transparent rounded-2xl focus:border-blue-500 focus:bg-white transition-all outline-none text-slate-900 font-semibold appearance-none"
                  >
                    {Object.keys(FEE_STRUCTURE.sections).map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                    <Phone size={12} /> Parent Contact
                  </label>
                  <input 
                    required
                    value={formData.parentContact}
                    onChange={e => setFormData({...formData, parentContact: e.target.value})}
                    className="w-full px-5 py-4 bg-slate-100/50 border-2 border-transparent rounded-2xl focus:border-blue-500 focus:bg-white transition-all outline-none text-slate-900 font-semibold"
                    placeholder="+265..."
                  />
                </div>
              </div>

              <div className="pt-2">
                 <label className="flex items-center gap-3 cursor-pointer group">
                    <div className="relative">
                      <input 
                        type="checkbox" 
                        className="peer hidden"
                        checked={formData.boarding}
                        onChange={e => setFormData({...formData, boarding: e.target.checked})}
                      />
                      <div className="w-14 h-8 bg-slate-200 rounded-full peer-checked:bg-blue-600 transition-colors" />
                      <div className="absolute left-1 top-1 w-6 h-6 bg-white rounded-full transition-transform peer-checked:translate-x-6 shadow-sm" />
                    </div>
                    <span className="text-sm font-bold text-slate-700 group-hover:text-blue-600 transition-colors">Boarding Student</span>
                 </label>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-3xl border-2 border-blue-100">
               <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Estimated Term Fees</span>
                  <span className="text-xs font-black text-blue-900 bg-white px-2 py-1 rounded-lg">MWK</span>
               </div>
               <p className="text-3xl font-black text-blue-900">
                 {new Intl.NumberFormat().format(calculatedFee)}
               </p>
               <p className="text-[10px] text-blue-500 mt-2 font-medium">
                 {formData.boarding 
                   ? 'Inclusive flat rate for tuition and boarding services' 
                   : `Standard tuition fee for ${formData.section} section`
                 }
               </p>
            </div>

            <button className="w-full py-5 bg-slate-900 text-white rounded-[1.5rem] font-bold hover:bg-slate-800 shadow-xl shadow-slate-200 transition-all flex items-center justify-center gap-2 group">
              <Save size={20} className="group-hover:rotate-12 transition-transform" />
              {student ? 'Update Record' : 'Complete Registration'}
            </button>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
