import React, { createContext, useContext, useState, useEffect } from 'react';
import { Student, Circle, Role, Parent, MemorizationEntry, Notification, AttendanceRecord, User, Staff, Task, Assignment, PointsLog } from '../types';
import { format, addDays } from 'date-fns';

interface AppContextType {
  user: User | null; // Currently logged in user
  login: (username: string, role: Role) => boolean;
  logout: () => void;

  students: Student[];
  circles: Circle[];
  parents: Parent[];
  staff: Staff[]; // Admins and Teachers
  memorizationLogs: MemorizationEntry[];
  notifications: Notification[];
  attendanceRecords: AttendanceRecord[];
  tasks: Task[];
  assignments: Assignment[];
  pointsLogs: PointsLog[];
  appLogo: string | null;
  
  // Student Actions
  addStudent: (student: Omit<Student, 'id'>) => void;
  updateStudent: (id: string, student: Partial<Student>) => void;
  deleteStudent: (id: string) => void;

  // Circle Actions
  addCircle: (circle: Omit<Circle, 'id' | 'studentCount'>) => void;
  updateCircle: (id: string, circle: Partial<Circle>) => void;
  deleteCircle: (id: string) => void;
  
  // Parent Actions
  addParent: (parent: Omit<Parent, 'id'>) => void;
  updateParent: (id: string, parent: Partial<Parent>) => void;
  deleteParent: (id: string) => void;
  linkStudentToParent: (studentId: string, parentId: string) => void;

  // Staff Actions
  addStaff: (staff: Omit<Staff, 'id'>) => void;
  updateStaff: (id: string, staff: Partial<Staff>) => void;
  deleteStaff: (id: string) => void;
  
  // Memorization Actions
  addMemorizationLog: (log: Omit<MemorizationEntry, 'id'>) => void;
  
  // Attendance Actions
  markAttendance: (records: AttendanceRecord[]) => void;
  
  // Notification Actions
  sendNotification: (parentId: string, studentId: string, type: Notification['type'], message: string) => void;
  
  // Task Actions
  addTask: (text: string) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;

  // Assignment Actions
  toggleAssignmentCompletion: (id: string) => void;

  // Points Actions
  updatePoints: (studentId: string, amount: number, reason: string, type: 'ADD' | 'DEDUCT') => void;

  // UI Actions
  isSidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  updateAppLogo: (logo: string | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const INITIAL_STUDENTS: Student[] = [
  { id: '1', name: 'عبد الله أحمد', circleId: '1', juz: 5, status: 'نشط', attendance: '95%', role: Role.STUDENT, email: 'abdullah@example.com', parentId: 'p1', memorizationLevel: 5, attendanceRate: 95, points: 120 },
  { id: '2', name: 'محمد علي', circleId: '1', juz: 12, status: 'نشط', attendance: '88%', role: Role.STUDENT, email: 'mohammed@example.com', parentId: 'p2', memorizationLevel: 12, attendanceRate: 88, points: 85 },
  { id: '3', name: 'يوسف حسن', circleId: '2', juz: 2, status: 'غير نشط', attendance: '40%', role: Role.STUDENT, email: 'youssef@example.com', parentId: 'p3', memorizationLevel: 2, attendanceRate: 40, points: 30 },
  { id: '4', name: 'إبراهيم خليل', circleId: '3', juz: 8, status: 'نشط', attendance: '92%', role: Role.STUDENT, email: 'ibrahim@example.com', parentId: 'p4', memorizationLevel: 8, attendanceRate: 92, points: 200 },
  { id: '5', name: 'عمر فاروق', circleId: '2', juz: 15, status: 'نشط', attendance: '98%', role: Role.STUDENT, email: 'omar@example.com', parentId: 'p5', memorizationLevel: 15, attendanceRate: 98, points: 350 },
];

const INITIAL_CIRCLES: Circle[] = [
  { id: '1', name: 'حلقة أبو بكر الصديق', teacherId: 't1', teacherName: 'الشيخ أحمد', studentCount: 12, maxStudents: 15, schedule: '16:00 - 18:00', days: 'السبت، الاثنين، الأربعاء' },
  { id: '2', name: 'حلقة عمر بن الخطاب', teacherId: 't2', teacherName: 'الشيخ يوسف', studentCount: 15, maxStudents: 15, schedule: '16:00 - 18:00', days: 'الأحد، الثلاثاء، الخميس' },
  { id: '3', name: 'حلقة عثمان بن عفان', teacherId: 't3', teacherName: 'الشيخ كريم', studentCount: 8, maxStudents: 12, schedule: '18:00 - 20:00', days: 'يومياً' },
];

const INITIAL_PARENTS: Parent[] = [
  { id: 'p1', name: 'أحمد عبد الله', role: Role.PARENT, email: 'parent1@example.com', phone: '0501234567', studentIds: ['1'], username: 'abu_abdullah' },
  { id: 'p2', name: 'علي محمد', role: Role.PARENT, email: 'parent2@example.com', phone: '0507654321', studentIds: ['2'], username: 'abu_mohammed' },
];

const INITIAL_STAFF: Staff[] = [
  { id: 'admin1', name: 'المسؤول العام', role: Role.ADMIN, email: 'admin@example.com', username: 'admin', phone: '00000000' },
  { id: 't1', name: 'الشيخ أحمد', role: Role.TEACHER, email: 'ahmed@example.com', username: 'teacher1', phone: '050555555' },
  { id: 't2', name: 'الشيخ يوسف', role: Role.TEACHER, email: 'yousef@example.com', username: 'teacher2', phone: '050666666' },
];

const INITIAL_LOGS: MemorizationEntry[] = [
  { id: 'm1', studentId: '1', date: '2024-03-10', type: 'NEW', surah: 'البقرة', versesFrom: 1, versesTo: 10, rating: 5, teacherId: 't1', notes: 'ممتاز' },
];

const INITIAL_TASKS: Task[] = [
  { id: 't1', text: 'مراجعة خطة الحفظ الأسبوعية', completed: false },
  { id: 't2', text: 'إعداد تقارير الطلاب الشهرية', completed: true },
];

const INITIAL_ASSIGNMENTS: Assignment[] = [
  { 
    id: 'a1', studentId: '1', title: 'مراجعة سورة النبأ', 
    description: 'يرجى مراجعة سورة النبأ كاملة مع التركيز على أحكام المد.', 
    dueDate: format(addDays(new Date(), 1), 'yyyy-MM-dd'), 
    isCompletedByParent: false, 
    assignedDate: format(new Date(), 'yyyy-MM-dd') 
  },
  { 
    id: 'a2', studentId: '1', title: 'حفظ الآيات 1-5 من سورة النازعات', 
    description: 'تسميع غداً في الحلقة.', 
    dueDate: format(addDays(new Date(), 1), 'yyyy-MM-dd'), 
    isCompletedByParent: true, 
    assignedDate: format(new Date(), 'yyyy-MM-dd') 
  },
];

const INITIAL_POINTS_LOGS: PointsLog[] = [
  { id: 'pl1', studentId: '5', amount: 50, reason: 'إتمام حفظ جزء عم كاملاً', date: '2024-03-09', type: 'ADD', teacherId: 't1' },
  { id: 'pl2', studentId: '1', amount: 10, reason: 'التميز في الحلقة', date: '2024-03-10', type: 'ADD', teacherId: 't1' },
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // --- Auth State ---
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('currentUser');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // --- Data States ---
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('students');
    return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
  });
  
  const [circles, setCircles] = useState<Circle[]>(() => {
    const saved = localStorage.getItem('circles');
    return saved ? JSON.parse(saved) : INITIAL_CIRCLES;
  });
  
  const [parents, setParents] = useState<Parent[]>(() => {
    const saved = localStorage.getItem('parents');
    return saved ? JSON.parse(saved) : INITIAL_PARENTS;
  });

  const [staff, setStaff] = useState<Staff[]>(() => {
    const saved = localStorage.getItem('staff');
    return saved ? JSON.parse(saved) : INITIAL_STAFF;
  });

  const [memorizationLogs, setMemorizationLogs] = useState<MemorizationEntry[]>(() => {
    const saved = localStorage.getItem('memorizationLogs');
    return saved ? JSON.parse(saved) : INITIAL_LOGS;
  });

  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem('notifications');
    return saved ? JSON.parse(saved) : [];
  });

  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>(() => {
    const saved = localStorage.getItem('attendanceRecords');
    return saved ? JSON.parse(saved) : [];
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  });

  const [assignments, setAssignments] = useState<Assignment[]>(() => {
    const saved = localStorage.getItem('assignments');
    return saved ? JSON.parse(saved) : INITIAL_ASSIGNMENTS;
  });

  const [pointsLogs, setPointsLogs] = useState<PointsLog[]>(() => {
    const saved = localStorage.getItem('pointsLogs');
    return saved ? JSON.parse(saved) : INITIAL_POINTS_LOGS;
  });

  const [appLogo, setAppLogo] = useState<string | null>(() => {
    return localStorage.getItem('appLogo');
  });

  const [isSidebarOpen, setSidebarOpen] = useState(false);

  // Persistence
  useEffect(() => { localStorage.setItem('currentUser', JSON.stringify(user)); }, [user]);
  useEffect(() => { localStorage.setItem('students', JSON.stringify(students)); }, [students]);
  useEffect(() => { localStorage.setItem('circles', JSON.stringify(circles)); }, [circles]);
  useEffect(() => { localStorage.setItem('parents', JSON.stringify(parents)); }, [parents]);
  useEffect(() => { localStorage.setItem('staff', JSON.stringify(staff)); }, [staff]);
  useEffect(() => { localStorage.setItem('memorizationLogs', JSON.stringify(memorizationLogs)); }, [memorizationLogs]);
  useEffect(() => { localStorage.setItem('notifications', JSON.stringify(notifications)); }, [notifications]);
  useEffect(() => { localStorage.setItem('attendanceRecords', JSON.stringify(attendanceRecords)); }, [attendanceRecords]);
  useEffect(() => { localStorage.setItem('tasks', JSON.stringify(tasks)); }, [tasks]);
  useEffect(() => { localStorage.setItem('assignments', JSON.stringify(assignments)); }, [assignments]);
  useEffect(() => { localStorage.setItem('pointsLogs', JSON.stringify(pointsLogs)); }, [pointsLogs]);
  useEffect(() => { 
    if (appLogo) {
      localStorage.setItem('appLogo', appLogo);
    } else {
      localStorage.removeItem('appLogo');
    }
  }, [appLogo]);

  // --- Auth Actions ---
  const login = (username: string, role: Role): boolean => {
    if (role === Role.ADMIN || role === Role.TEACHER) {
      // Find in staff list
      const staffMember = staff.find(s => s.username === username);
      // For MVP, we ignore password checks or role mismatch in list vs selection, 
      // but strictly we should check: staffMember.role === role
      if (staffMember && (staffMember.role === role || staffMember.role === Role.ADMIN)) {
         setUser(staffMember);
         return true;
      }
      // Fallback for hardcoded admin if deleted accidentally
      if (username === 'admin' && role === Role.ADMIN) {
        setUser({ id: 'admin_master', name: 'Master Admin', role: Role.ADMIN, email: 'admin@system.com' });
        return true;
      }
    } else if (role === Role.PARENT) {
      const parent = parents.find(p => p.username === username);
      if (parent) {
        setUser(parent);
        return true;
      }
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  // --- Data Actions ---

  const addStudent = (studentData: Omit<Student, 'id'>) => {
    const newStudent: Student = {
      ...studentData,
      id: Math.random().toString(36).substr(2, 9),
      points: studentData.points || 0
    };
    setStudents(prev => [...prev, newStudent]);
  };

  const updateStudent = (id: string, updatedData: Partial<Student>) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, ...updatedData } : s));
  };

  const deleteStudent = (id: string) => {
    setStudents(prev => prev.filter(s => s.id !== id));
  };

  const addCircle = (circleData: Omit<Circle, 'id' | 'studentCount'>) => {
    const newCircle: Circle = {
      ...circleData,
      id: Math.random().toString(36).substr(2, 9),
      studentCount: 0
    };
    setCircles(prev => [...prev, newCircle]);
  };

  const updateCircle = (id: string, updatedData: Partial<Circle>) => {
    setCircles(prev => prev.map(c => c.id === id ? { ...c, ...updatedData } : c));
  };

  const deleteCircle = (id: string) => {
    setCircles(prev => prev.filter(c => c.id !== id));
  };

  const addParent = (parentData: Omit<Parent, 'id'>) => {
    const newParent: Parent = {
      ...parentData,
      id: Math.random().toString(36).substr(2, 9),
    };
    setParents(prev => [...prev, newParent]);
  };

  const updateParent = (id: string, parentData: Partial<Parent>) => {
    setParents(prev => prev.map(p => p.id === id ? { ...p, ...parentData } : p));
  };

  const deleteParent = (id: string) => {
    setParents(prev => prev.filter(p => p.id !== id));
  };

  const linkStudentToParent = (studentId: string, parentId: string) => {
    setStudents(prev => prev.map(s => s.id === studentId ? { ...s, parentId } : s));
    setParents(prev => prev.map(p => {
       if (p.id === parentId && !p.studentIds.includes(studentId)) {
         return { ...p, studentIds: [...p.studentIds, studentId] };
       }
       return p;
    }));
  };

  const addStaff = (staffData: Omit<Staff, 'id'>) => {
    const newStaff: Staff = {
      ...staffData,
      id: Math.random().toString(36).substr(2, 9),
    };
    setStaff(prev => [...prev, newStaff]);
  };

  const updateStaff = (id: string, staffData: Partial<Staff>) => {
    setStaff(prev => prev.map(s => s.id === id ? { ...s, ...staffData } : s));
  };

  const deleteStaff = (id: string) => {
    setStaff(prev => prev.filter(s => s.id !== id));
  };

  const addMemorizationLog = (logData: Omit<MemorizationEntry, 'id'>) => {
    const newLog: MemorizationEntry = {
      ...logData,
      id: Math.random().toString(36).substr(2, 9),
    };
    setMemorizationLogs(prev => [newLog, ...prev]);
  };

  const markAttendance = (records: AttendanceRecord[]) => {
    setAttendanceRecords(prev => {
        const newRecords = [...prev];
        records.forEach(r => {
            const index = newRecords.findIndex(ex => ex.studentId === r.studentId && ex.date === r.date);
            if (index >= 0) {
                newRecords[index] = r;
            } else {
                newRecords.push(r);
            }
        });
        return newRecords;
    });
  };

  const sendNotification = (parentId: string, studentId: string, type: Notification['type'], message: string) => {
    const newNotification: Notification = {
      id: Math.random().toString(36).substr(2, 9),
      parentId,
      studentId,
      type,
      message,
      date: format(new Date(), 'yyyy-MM-dd HH:mm'),
      isRead: false
    };
    setNotifications(prev => [newNotification, ...prev]);
  };

  // --- Task Actions ---
  const addTask = (text: string) => {
    const newTask: Task = {
      id: Math.random().toString(36).substr(2, 9),
      text,
      completed: false
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  // --- Assignment Actions ---
  const toggleAssignmentCompletion = (id: string) => {
    setAssignments(prev => prev.map(a => a.id === id ? { ...a, isCompletedByParent: !a.isCompletedByParent } : a));
  };

  // --- Points Actions ---
  const updatePoints = (studentId: string, amount: number, reason: string, type: 'ADD' | 'DEDUCT') => {
    const pointAmount = type === 'ADD' ? amount : -amount;
    
    // Update student balance
    setStudents(prev => prev.map(s => 
      s.id === studentId ? { ...s, points: Math.max(0, (s.points || 0) + pointAmount) } : s
    ));

    // Add log entry
    const newLog: PointsLog = {
      id: Math.random().toString(36).substr(2, 9),
      studentId,
      amount,
      reason,
      date: format(new Date(), 'yyyy-MM-dd'),
      type,
      teacherId: user?.id
    };
    setPointsLogs(prev => [newLog, ...prev]);

    // Send Notification to Parent if adding points
    if (type === 'ADD') {
      const student = students.find(s => s.id === studentId);
      if (student && student.parentId) {
        sendNotification(
          student.parentId,
          studentId,
          'REWARD',
          `تهانينا! حصل ${student.name} على ${amount} نقطة. السبب: ${reason}`
        );
      }
    }
  };

  const updateAppLogo = (logo: string | null) => {
    setAppLogo(logo);
  };

  return (
    <AppContext.Provider value={{ 
      user,
      login,
      logout,
      students, 
      circles, 
      parents,
      staff,
      memorizationLogs,
      notifications,
      attendanceRecords,
      tasks,
      assignments,
      pointsLogs,
      appLogo,
      addStudent, 
      updateStudent, 
      deleteStudent,
      addCircle,
      updateCircle,
      deleteCircle,
      addParent,
      updateParent,
      deleteParent,
      linkStudentToParent,
      addStaff,
      updateStaff,
      deleteStaff,
      addMemorizationLog,
      markAttendance,
      sendNotification,
      addTask,
      toggleTask,
      deleteTask,
      toggleAssignmentCompletion,
      updatePoints,
      isSidebarOpen,
      setSidebarOpen,
      updateAppLogo
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};