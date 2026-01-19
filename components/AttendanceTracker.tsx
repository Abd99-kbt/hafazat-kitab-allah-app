import React, { useState } from 'react';
import { Calendar as CalendarIcon, Save, BellRing } from 'lucide-react';
import { format } from 'date-fns';
import { useApp } from '../context/AppContext';
import { AttendanceRecord } from '../types';

export const AttendanceTracker: React.FC = () => {
  const { students, sendNotification, parents, markAttendance } = useApp();
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [attendance, setAttendance] = useState<Record<string, string>>({});
  const [toast, setToast] = useState<string | null>(null);

  const handleStatusChange = (studentId: string, status: string) => {
    setAttendance(prev => ({ ...prev, [studentId]: status }));
  };

  const saveAttendance = () => {
    const records: AttendanceRecord[] = Object.entries(attendance).map(([studentId, status]) => ({
      id: Math.random().toString(36).substr(2, 9),
      studentId,
      date: selectedDate,
      status: status as 'PRESENT' | 'ABSENT' | 'LATE' | 'EXCUSED'
    }));

    if (records.length === 0) {
      showToast('يرجى تسجيل حالة طالب واحد على الأقل');
      return;
    }

    markAttendance(records);
    
    // Check for absences and send notifications
    records.forEach(record => {
       if (record.status === 'ABSENT') {
          const student = students.find(s => s.id === record.studentId);
          if (student && student.parentId) {
             const parent = parents.find(p => p.id === student.parentId);
             if (parent) {
               sendNotification(
                 parent.id, 
                 student.id, 
                 'ABSENCE', 
                 `تنبيه غياب: نود إعلامكم بغياب الطالب ${student.name} عن الحلقة اليوم بتاريخ ${selectedDate}.`
               );
             }
          }
       }
    });

    showToast('تم حفظ سجل الحضور وإرسال الإشعارات بنجاح');
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const statusMap: Record<string, string> = {
    'PRESENT': 'حاضر',
    'ABSENT': 'غائب',
    'LATE': 'متأخر',
    'EXCUSED': 'بعذر'
  };

  return (
    <div className="space-y-6 relative">
       {/* Toast Notification */}
       {toast && (
         <div className="fixed top-20 left-1/2 -translate-x-1/2 bg-slate-800 text-white px-6 py-3 rounded-full shadow-lg z-50 animate-in fade-in slide-in-from-top-4 flex items-center gap-2 font-arabic">
            <BellRing size={18} className="text-amber-400" />
            {toast}
         </div>
       )}

       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 font-arabic">تسجيل الحضور اليومي</h1>
          <p className="text-slate-500 mt-1 font-arabic">يتم إرسال إشعارات تلقائية للأهل عند تسجيل الغياب وحفظ السجل.</p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch gap-3 w-full md:w-auto">
          <div className="bg-white border border-slate-200 rounded-lg px-3 py-2 flex items-center gap-2">
             <CalendarIcon size={18} className="text-slate-400" />
             <input 
               type="date" 
               value={selectedDate}
               onChange={(e) => setSelectedDate(e.target.value)}
               className="text-sm text-slate-700 focus:outline-none bg-transparent w-full"
             />
          </div>
          <button 
            onClick={saveAttendance}
            className="bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700 transition flex items-center justify-center gap-2 font-medium font-arabic"
          >
             <Save size={18} />
             حفظ السجل
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
         <div className="grid grid-cols-1 divide-y divide-slate-100">
            {students.slice(0, 10).map(student => (
              <div key={student.id} className="p-4 flex flex-col sm:flex-row items-center justify-between gap-4 hover:bg-slate-50 transition-colors">
                 <div className="flex items-center gap-4 w-full sm:w-auto">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 font-bold shrink-0">
                       {student.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-medium text-slate-800 font-arabic">{student.name}</div>
                      {student.parentId && <div className="text-xs text-emerald-600 font-arabic">مرتبط بولي أمر</div>}
                    </div>
                 </div>
                 <div className="flex flex-wrap justify-center gap-2 bg-slate-100 p-1 rounded-lg w-full sm:w-auto">
                    {['PRESENT', 'ABSENT', 'LATE', 'EXCUSED'].map((status) => {
                      const isActive = attendance[student.id] === status || (status === 'PRESENT' && !attendance[student.id]);
                      let activeClass = '';
                      if (isActive) {
                        if (status === 'PRESENT') activeClass = 'bg-white text-emerald-600 shadow-sm';
                        else if (status === 'ABSENT') activeClass = 'bg-white text-red-600 shadow-sm ring-1 ring-red-100';
                        else if (status === 'LATE') activeClass = 'bg-white text-amber-600 shadow-sm';
                        else activeClass = 'bg-white text-blue-600 shadow-sm';
                      } else {
                        activeClass = 'text-slate-500 hover:text-slate-700';
                      }

                      return (
                        <button
                          key={status}
                          onClick={() => handleStatusChange(student.id, status)}
                          className={`flex-1 sm:flex-none px-4 py-1.5 rounded-md text-sm font-medium transition-all font-arabic ${activeClass}`}
                        >
                          {statusMap[status]}
                        </button>
                      );
                    })}
                 </div>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
};