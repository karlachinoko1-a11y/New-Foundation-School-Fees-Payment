import { Section, PaymentMethod } from "./constants";

export interface Student {
  id: string;
  name: string;
  section: Section;
  boarding: boolean;
  parentContact: string;
  totalPaid: number;
  balance: number;
  createdAt: any;
}

export interface Payment {
  id: string;
  studentId: string;
  studentName?: string; // Joint data
  amount: number;
  method: PaymentMethod;
  reference: string;
  date: any;
  recordedAt: any;
}

export interface DashboardStats {
  totalStudents: number;
  totalCollected: number;
  totalOutstanding: number;
  methodStats: { name: string; value: number }[];
}
