import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { Plus, Search, Edit2, Trash2, Phone, BadgeCheck, GraduationCap } from 'lucide-react';
import { formatCurrency, cn } from '../lib/utils';
import { Student } from '../types';
import { StudentModal } from '../components/StudentModal';
import { useRecords } from '../context/RecordsContext';

export function Students() {
  const { students, deleteStudent } = useRecords();
  const [showModal, setShowModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | undefined>(undefined);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredStudents = students.filter(student => 
    student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.parentContact.includes(searchQuery)
  );

  const handleEdit = (student: Student) => {
    setSelectedStudent(student);
    setShowModal(true);
  };

  const handleAdd = () => {
    setSelectedStudent(undefined);
    setShowModal(true);
  };

  return (
    <Layout title="Student Management">
      <div className="flex flex-col gap-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search students..." 
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm w-80 focus:ring-4 focus:ring-blue-50 focus:border-blue-500 transition-all outline-none"
              />
            </div>
          </div>

          <button 
            onClick={handleAdd}
            className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 shadow-lg shadow-blue-500/25 transition-all active:scale-95"
          >
            <Plus size={18} />
            Add New Student
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Student Info</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Section</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Type</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Payment Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest text-right">Balance</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.length > 0 ? filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 font-bold group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">
                        {student.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">{student.name}</p>
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <Phone size={12} />
                          {student.parentContact}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <GraduationCap size={16} className="text-blue-500" />
                      <span className="text-sm font-medium text-slate-700">{student.section}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider",
                      student.boarding 
                        ? "bg-purple-100 text-purple-700" 
                        : "bg-orange-100 text-orange-700"
                    )}>
                      {student.boarding ? 'Boarding' : 'Day Student'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {student.balance === 0 ? (
                      <span className="inline-flex items-center gap-1 text-emerald-600 font-bold text-xs">
                        <BadgeCheck size={14} />
                        Fully Paid
                      </span>
                    ) : (
                      <div className="w-24 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                        <div 
                          className="bg-amber-500 h-full rounded-full" 
                          style={{ width: `${Math.min(100, (student.totalPaid / (student.totalPaid + student.balance)) * 100)}%` }}
                        />
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className={cn(
                      "text-sm font-bold",
                      student.balance > 0 ? "text-red-600" : "text-emerald-600"
                    )}>
                      {formatCurrency(student.balance)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 lg:opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => handleEdit(student)}
                        className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Edit Student"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button 
                        onClick={() => deleteStudent(student.id)}
                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete Student"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-500 font-medium italic">
                    No students found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <StudentModal 
          student={selectedStudent} 
          onClose={() => setShowModal(false)} 
        />
      )}
    </Layout>
  );
}
