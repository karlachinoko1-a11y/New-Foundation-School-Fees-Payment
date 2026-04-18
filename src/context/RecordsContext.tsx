import React, { createContext, useContext, useState, useEffect } from 'react';
import { Student, Payment, DashboardStats } from '../types';
import { FEE_STRUCTURE } from '../constants';

interface RecordsContextType {
  students: Student[];
  payments: Payment[];
  addStudent: (student: Omit<Student, 'id' | 'totalPaid' | 'balance' | 'createdAt'>) => void;
  updateStudent: (id: string, updates: Partial<Student>) => void;
  deleteStudent: (id: string) => void;
  addPayment: (payment: Omit<Payment, 'id' | 'recordedAt'>) => void;
  stats: DashboardStats;
}

const RecordsContext = createContext<RecordsContextType | undefined>(undefined);

export function RecordsProvider({ children }: { children: React.ReactNode }) {
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('nfps_students');
    return saved ? JSON.parse(saved) : [
      { id: '1', name: 'John Phiri', section: 'Standard 8', boarding: true, parentContact: '+265 999 123 456', totalPaid: 160000, balance: 500000, createdAt: new Date().toISOString() },
      { id: '2', name: 'Amina Banda', section: 'Junior', boarding: false, parentContact: '+265 888 765 432', totalPaid: 150000, balance: 0, createdAt: new Date().toISOString() },
      { id: '3', name: 'Zione Mwale', section: 'Infant', boarding: true, parentContact: '+265 991 222 333', totalPaid: 50000, balance: 550000, createdAt: new Date().toISOString() },
    ];
  });

  const [payments, setPayments] = useState<Payment[]>(() => {
    const saved = localStorage.getItem('nfps_payments');
    return saved ? JSON.parse(saved) : [
      { id: '1', studentId: '1', studentName: 'John Phiri', amount: 160000, method: 'Airtel Money', reference: 'AM-77281', date: new Date().toISOString(), recordedAt: new Date().toISOString() },
      { id: '2', studentId: '2', studentName: 'Amina Banda', amount: 150000, method: 'National Bank', reference: 'NBK-9921', date: new Date().toISOString(), recordedAt: new Date().toISOString() },
      { id: '3', studentId: '3', studentName: 'Zione Mwale', amount: 50000, method: 'Mpamba', reference: 'MPA-1123', date: new Date().toISOString(), recordedAt: new Date().toISOString() },
    ];
  });

  useEffect(() => {
    localStorage.setItem('nfps_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('nfps_payments', JSON.stringify(payments));
  }, [payments]);

  const calculateStudentBalance = (student: Student, currentPayments: Payment[]) => {
    const totalFees = student.boarding ? FEE_STRUCTURE.boarding : (FEE_STRUCTURE.sections[student.section] || 0);
    const totalPaid = currentPayments
      .filter(p => p.studentId === student.id)
      .reduce((sum, p) => sum + p.amount, 0);
    
    return {
      totalPaid,
      balance: Math.max(0, totalFees - totalPaid)
    };
  };

  const addStudent = (studentData: Omit<Student, 'id' | 'totalPaid' | 'balance' | 'createdAt'>) => {
    const totalFees = studentData.boarding ? FEE_STRUCTURE.boarding : (FEE_STRUCTURE.sections[studentData.section] || 0);
    const newStudent: Student = {
      ...studentData,
      id: Math.random().toString(36).substr(2, 9),
      totalPaid: 0,
      balance: totalFees,
      createdAt: new Date().toISOString(),
    };
    setStudents([...students, newStudent]);
  };

  const updateStudent = (id: string, updates: Partial<Student>) => {
    setStudents(students.map(s => {
      if (s.id === id) {
        const updated = { ...s, ...updates };
        const { totalPaid, balance } = calculateStudentBalance(updated, payments);
        return { ...updated, totalPaid, balance };
      }
      return s;
    }));
  };

  const deleteStudent = (id: string) => {
    if (window.confirm('Are you sure you want to delete this student and all their payment records?')) {
      setStudents(students.filter(s => s.id !== id));
      setPayments(payments.filter(p => p.studentId !== id));
    }
  };

  const addPayment = (paymentData: Omit<Payment, 'id' | 'recordedAt'>) => {
    const student = students.find(s => s.id === paymentData.studentId);
    if (!student) return;

    const newPayment: Payment = {
      ...paymentData,
      studentName: student.name,
      id: Math.random().toString(36).substr(2, 9),
      recordedAt: new Date().toISOString(),
    };

    const newPayments = [...payments, newPayment];
    setPayments(newPayments);

    // Update student balance
    setStudents(students.map(s => {
      if (s.id === paymentData.studentId) {
        const { totalPaid, balance } = calculateStudentBalance(s, newPayments);
        return { ...s, totalPaid, balance };
      }
      return s;
    }));
  };

  const stats: DashboardStats = {
    totalStudents: students.length,
    totalCollected: payments.reduce((sum, p) => sum + p.amount, 0),
    totalOutstanding: students.reduce((sum, s) => sum + s.balance, 0),
    methodStats: [
      { name: 'Airtel Money', value: payments.filter(p => p.method === 'Airtel Money').length },
      { name: 'Mpamba', value: payments.filter(p => p.method === 'Mpamba').length },
      { name: 'National Bank', value: payments.filter(p => p.method === 'National Bank').length },
      { name: 'FDH Bank', value: payments.filter(p => p.method === 'FDH Bank').length },
    ]
  };

  return (
    <RecordsContext.Provider value={{ students, payments, addStudent, updateStudent, deleteStudent, addPayment, stats }}>
      {children}
    </RecordsContext.Provider>
  );
}

export function useRecords() {
  const context = useContext(RecordsContext);
  if (!context) throw new Error('useRecords must be used within a RecordsProvider');
  return context;
}
