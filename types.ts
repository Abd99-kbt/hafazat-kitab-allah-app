
export enum Role {
  ADMIN = 'ADMIN',
  TEACHER = 'TEACHER',
  PARENT = 'PARENT',
  STUDENT = 'STUDENT'
}

export interface User {
  id: string;
  name: string;
  role: Role;
  email: string;
  avatar?: string;
  username?: string; // Made optional on base, required on subtypes usually
}

export interface Staff extends User {
  role: Role.ADMIN | Role.TEACHER;
  username: string;
  phone?: string;
  password?: string; // For simulation
}

export interface Parent extends User {
  role: Role.PARENT;
  phone: string;
  studentIds: string[]; // IDs of children
  username: string;     // For login
  password?: string;    // In a real app, this would be hashed
}

export interface Student extends User {
  role: Role.STUDENT;
  parentId?: string; // Link to parent
  circleId: string;
  memorizationLevel: number; // Juz count
  attendanceRate: number;
  status: 'نشط' | 'غير نشط' | 'متوقف';
  points: number; // New: Points balance
  // UI helper fields
  juz?: number;
  attendance?: string;
}

export interface Circle {
  id: string;
  name: string;
  teacherId: string;
  teacherName?: string;
  schedule: string;
  studentCount: number;
  maxStudents: number;
  days: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  date: string;
  status: 'PRESENT' | 'ABSENT' | 'LATE' | 'EXCUSED';
}

export interface MemorizationEntry {
  id: string;
  studentId: string;
  date: string;
  type: 'NEW' | 'REVIEW'; // حفظ جديد أو مراجعة
  surah: string;
  versesFrom: number;
  versesTo: number;
  rating: number; // 1-5 stars
  notes?: string;
  teacherId: string;
}

export interface Notification {
  id: string;
  parentId: string;
  studentId: string;
  type: 'ABSENCE' | 'PROGRESS' | 'GENERAL' | 'REWARD';
  message: string;
  date: string;
  isRead: boolean;
}

export interface Task {
  id: string;
  text: string;
  completed: boolean;
}

export interface Assignment {
  id: string;
  studentId: string;
  title: string; // e.g., "Review Surah Al-Mulk"
  description: string;
  dueDate: string;
  isCompletedByParent: boolean;
  assignedDate: string;
}

export interface PointsLog {
  id: string;
  studentId: string;
  amount: number;
  reason: string;
  date: string;
  type: 'ADD' | 'DEDUCT';
  teacherId?: string;
}
