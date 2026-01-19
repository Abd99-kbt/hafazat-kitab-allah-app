import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Trophy, Award, TrendingUp, Search, Plus, Minus, History, X } from 'lucide-react';
import { Student } from '../types';

export const PointsSystem: React.FC = () => {
  const { students, circles, updatePoints, pointsLogs } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [modalType, setModalType] = useState<'ADD' | 'DEDUCT'>('ADD');
  const [amount, setAmount] = useState<number>(10);
  const [reason, setReason] = useState('');

  // Get Top 3 Students
  const topStudents = [...students].sort((a, b) => (b.points || 0) - (a.points || 0)).slice(0, 3);

  const filteredStudents = students.filter(s => 
    s.name.includes(searchTerm) || 
    circles.find(c => c.id === s.circleId)?.name.includes(searchTerm)
  );

  const handleOpenModal = (student: Student, type: 'ADD' | 'DEDUCT') => {
    setSelectedStudent(student);
    setModalType(type);
    setAmount(10);
    setReason('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedStudent && amount > 0) {
      updatePoints(selectedStudent.id, amount, reason, modalType);
      setSelectedStudent(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800 font-arabic flex items-center gap-3">
           <Trophy className="text-yellow-500" size={32} />
           نظام النقاط والجوائز
        </h1>
        <p className="text-slate-500 mt-1 font-arabic">تحفيز الطلاب ومكافأتهم على الحفظ والالتزام.</p>
      </div>

      {/* Leaderboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         {topStudents.map((student, index) => (
            <div key={student.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4 relative overflow-hidden">
               <div className={`absolute top-0 left-0 w-2 h-full ${index === 0 ? 'bg-yellow-400' : index === 1 ? 'bg-slate-300' : 'bg-amber-600'}`}></div>
               <div className="text-4xl font-bold text-slate-200 absolute right-4 top-2 opacity-20">#{index + 1}</div>
               
               <div className={`w-16 h-16 rounded-full flex items-center justify-center font-bold text-2xl shrink-0 ${index === 0 ? 'bg-yellow-100 text-yellow-600' : index === 1 ? 'bg-slate-100 text-slate-600' : 'bg-amber-100 text-amber-700'}`}>
                  {student.name.charAt(0)}
               </div>
               <div>
                  <h3 className="font-bold text-slate-800 font-arabic text-lg">{student.name}</h3>
                  <p className="text-slate-500 font-arabic text-sm">{circles.find(c => c.id === student.circleId)?.name}</p>
                  <div className="mt-2 flex items-center gap-2">
                     <Award className="text-emerald-500" size={16} />
                     <span className="font-bold text-emerald-600">{student.points || 0} نقطة</span>
                  </div>
               </div>
            </div>
         ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         {/* Main List */}
         <div className="lg:col-span-2 space-y-4">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
               <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
                  <h3 className="font-bold text-slate-800 font-arabic">قائمة الطلاب</h3>
                  <div className="relative w-full md:w-64">
                     <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                     <input 
                        type="text" 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="بحث عن طالب..." 
                        className="w-full pr-10 pl-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-arabic"
                     />
                  </div>
               </div>
               
               <div className="overflow-x-auto">
                 <table className="w-full text-right">
                    <thead className="bg-slate-50 text-slate-500 text-sm font-arabic">
                       <tr>
                         <th className="p-4">اسم الطالب</th>
                         <th className="p-4">الحلقة</th>
                         <th className="p-4">رصيد النقاط</th>
                         <th className="p-4 text-center">إجراءات</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                       {filteredStudents.map(student => (
                          <tr key={student.id} className="hover:bg-slate-50 transition-colors">
                             <td className="p-4 font-bold text-slate-800 font-arabic">{student.name}</td>
                             <td className="p-4 text-slate-600 font-arabic">{circles.find(c => c.id === student.circleId)?.name}</td>
                             <td className="p-4">
                                <span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full font-bold font-arabic">
                                  {student.points || 0}
                                </span>
                             </td>
                             <td className="p-4">
                                <div className="flex justify-center gap-2">
                                   <button 
                                     onClick={() => handleOpenModal(student, 'ADD')}
                                     className="flex items-center gap-1 bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold font-arabic hover:bg-emerald-700 transition"
                                   >
                                      <Plus size={14} /> إضافة
                                   </button>
                                   <button 
                                     onClick={() => handleOpenModal(student, 'DEDUCT')}
                                     className="flex items-center gap-1 bg-red-50 text-red-600 px-3 py-1.5 rounded-lg text-xs font-bold font-arabic hover:bg-red-100 transition"
                                   >
                                      <Minus size={14} /> خصم
                                   </button>
                                </div>
                             </td>
                          </tr>
                       ))}
                    </tbody>
                 </table>
               </div>
            </div>
         </div>

         {/* History Log */}
         <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 h-full flex flex-col max-h-[600px]">
               <div className="p-4 border-b border-slate-100 flex items-center gap-2">
                  <History className="text-slate-400" />
                  <h3 className="font-bold text-slate-800 font-arabic">سجل العمليات الأخير</h3>
               </div>
               <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {pointsLogs.length === 0 ? (
                     <p className="text-center text-slate-400 py-8 font-arabic">لا توجد عمليات مسجلة</p>
                  ) : (
                     pointsLogs.slice(0, 10).map(log => {
                        const student = students.find(s => s.id === log.studentId);
                        return (
                           <div key={log.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                              <div className="flex justify-between items-start mb-1">
                                 <span className={`text-xs font-bold px-2 py-0.5 rounded ${log.type === 'ADD' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                                    {log.type === 'ADD' ? '+' : '-'}{log.amount}
                                 </span>
                                 <span className="text-xs text-slate-400">{log.date}</span>
                              </div>
                              <p className="font-bold text-slate-800 text-sm font-arabic">{student?.name}</p>
                              <p className="text-xs text-slate-500 mt-1 font-arabic">{log.reason}</p>
                           </div>
                        );
                     })
                  )}
               </div>
            </div>
         </div>
      </div>

      {/* Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
           <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl animate-in fade-in zoom-in duration-200">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                 <h2 className="text-xl font-bold font-arabic">
                    {modalType === 'ADD' ? 'مكافأة الطالب' : 'خصم نقاط'}
                 </h2>
                 <button onClick={() => setSelectedStudent(null)} className="text-slate-400 hover:text-red-500">
                    <X size={24} />
                 </button>
              </div>
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                 <div className="text-center mb-4">
                    <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-2 text-2xl font-bold text-slate-600">
                       {selectedStudent.name.charAt(0)}
                    </div>
                    <h3 className="font-bold text-lg">{selectedStudent.name}</h3>
                    <p className="text-slate-500 text-sm font-arabic">الرصيد الحالي: {selectedStudent.points || 0}</p>
                 </div>

                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1 font-arabic">عدد النقاط</label>
                    <input 
                      type="number" 
                      min="1" 
                      value={amount} 
                      onChange={(e) => setAmount(parseInt(e.target.value))}
                      className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-center font-bold text-lg"
                    />
                 </div>

                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1 font-arabic">السبب</label>
                    <input 
                      type="text" 
                      required
                      value={reason} 
                      onChange={(e) => setReason(e.target.value)}
                      placeholder={modalType === 'ADD' ? 'مثال: حفظ سورة الملك كاملاً' : 'مثال: الغياب بدون عذر'}
                      className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-arabic"
                    />
                 </div>

                 <button 
                   type="submit" 
                   className={`w-full py-3 rounded-xl font-bold text-white font-arabic transition shadow-lg ${
                      modalType === 'ADD' 
                        ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-900/20' 
                        : 'bg-red-600 hover:bg-red-700 shadow-red-900/20'
                   }`}
                 >
                    {modalType === 'ADD' ? 'منح النقاط' : 'تأكيد الخصم'}
                 </button>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};
