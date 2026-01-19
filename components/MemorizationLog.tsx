import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Save, BookOpen, Star, History, User } from 'lucide-react';
import { format } from 'date-fns';

export const MemorizationLog: React.FC = () => {
  const { students, circles, memorizationLogs, addMemorizationLog } = useApp();
  
  const [selectedStudentId, setSelectedStudentId] = useState<string>('');
  const [type, setType] = useState<'NEW' | 'REVIEW'>('NEW');
  const [surah, setSurah] = useState('');
  const [versesFrom, setVersesFrom] = useState(1);
  const [versesTo, setVersesTo] = useState(10);
  const [rating, setRating] = useState(5);
  const [notes, setNotes] = useState('');

  const selectedStudent = students.find(s => s.id === selectedStudentId);
  const studentLogs = memorizationLogs.filter(l => l.studentId === selectedStudentId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentId) return;

    addMemorizationLog({
      studentId: selectedStudentId,
      date: format(new Date(), 'yyyy-MM-dd'),
      type,
      surah,
      versesFrom,
      versesTo,
      rating,
      notes,
      teacherId: 'current_teacher' // In a real app, from auth context
    });

    // Reset form partial
    setNotes('');
    setSurah('');
    alert('تم حفظ السجل بنجاح');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 font-arabic">إدارة الحفظ والتسميع</h1>
          <p className="text-slate-500 mt-1 font-arabic">تسجيل ومتابعة تقدم الطلاب في الحفظ والمراجعة.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Selection & Form */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
             <label className="block text-sm font-medium text-slate-700 mb-2 font-arabic">اختر الطالب</label>
             <div className="relative">
                <select 
                  className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 font-arabic appearance-none bg-white"
                  value={selectedStudentId}
                  onChange={(e) => setSelectedStudentId(e.target.value)}
                >
                  <option value="">-- اختر طالباً --</option>
                  {students.map(s => (
                    <option key={s.id} value={s.id}>{s.name} - {circles.find(c => c.id === s.circleId)?.name}</option>
                  ))}
                </select>
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
             </div>
          </div>

          {selectedStudentId && (
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 animate-in fade-in slide-in-from-bottom-4">
              <h2 className="text-xl font-bold text-slate-800 mb-4 font-arabic flex items-center gap-2">
                <BookOpen className="text-emerald-600" />
                تسجيل تسميع جديد: <span className="text-emerald-700">{selectedStudent?.name}</span>
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                   <button 
                     type="button"
                     onClick={() => setType('NEW')}
                     className={`p-3 rounded-xl font-bold font-arabic border transition-all ${type === 'NEW' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-600 border-slate-200'}`}
                   >
                     حفظ جديد
                   </button>
                   <button 
                     type="button"
                     onClick={() => setType('REVIEW')}
                     className={`p-3 rounded-xl font-bold font-arabic border transition-all ${type === 'REVIEW' ? 'bg-amber-500 text-white border-amber-500' : 'bg-white text-slate-600 border-slate-200'}`}
                   >
                     مراجعة
                   </button>
                </div>

                <div>
                   <label className="block text-sm font-medium text-slate-700 mb-1 font-arabic">اسم السورة</label>
                   <input 
                      required
                      type="text" 
                      placeholder="مثال: البقرة"
                      value={surah}
                      onChange={(e) => setSurah(e.target.value)}
                      className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-arabic"
                   />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1 font-arabic">من آية</label>
                    <input 
                        type="number" min="1"
                        value={versesFrom}
                        onChange={(e) => setVersesFrom(parseInt(e.target.value))}
                        className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1 font-arabic">إلى آية</label>
                    <input 
                        type="number" min="1"
                        value={versesTo}
                        onChange={(e) => setVersesTo(parseInt(e.target.value))}
                        className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div>
                   <label className="block text-sm font-medium text-slate-700 mb-1 font-arabic">التقييم</label>
                   <div className="flex gap-2">
                     {[1, 2, 3, 4, 5].map((star) => (
                       <button
                         type="button"
                         key={star}
                         onClick={() => setRating(star)}
                         className="focus:outline-none transition-transform hover:scale-110"
                       >
                         <Star size={32} className={star <= rating ? "text-yellow-400 fill-yellow-400" : "text-slate-200"} />
                       </button>
                     ))}
                   </div>
                </div>

                <div>
                   <label className="block text-sm font-medium text-slate-700 mb-1 font-arabic">ملاحظات المعلم</label>
                   <textarea 
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      rows={3}
                      className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-arabic"
                      placeholder="أخطاء التجويد، مستوى الإتقان..."
                   />
                </div>

                <button type="submit" className="w-full py-3 bg-emerald-600 text-white rounded-xl font-bold shadow-lg shadow-emerald-900/20 hover:bg-emerald-700 transition font-arabic flex items-center justify-center gap-2">
                   <Save size={20} />
                   حفظ السجل
                </button>
              </form>
            </div>
          )}
        </div>

        {/* History Log */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 h-full flex flex-col">
            <div className="p-4 border-b border-slate-100 flex items-center gap-2">
              <History className="text-slate-400" />
              <h3 className="font-bold text-slate-800 font-arabic">
                 {selectedStudentId ? 'سجل الحفظ للطالب' : 'آخر السجلات'}
              </h3>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-3 max-h-[600px]">
               {(selectedStudentId ? studentLogs : memorizationLogs).length === 0 ? (
                 <p className="text-center text-slate-400 py-8 font-arabic">لا توجد سجلات بعد</p>
               ) : (
                 (selectedStudentId ? studentLogs : memorizationLogs).map(log => (
                   <div key={log.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                      <div className="flex justify-between items-start mb-2">
                         <span className={`text-xs font-bold px-2 py-1 rounded-md ${log.type === 'NEW' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                           {log.type === 'NEW' ? 'حفظ جديد' : 'مراجعة'}
                         </span>
                         <span className="text-xs text-slate-400">{log.date}</span>
                      </div>
                      <h4 className="font-bold text-slate-800 font-arabic">سورة {log.surah}</h4>
                      <p className="text-sm text-slate-600 font-arabic">الآيات: {log.versesFrom} - {log.versesTo}</p>
                      <div className="flex items-center gap-1 mt-2">
                         {Array.from({length: 5}).map((_, i) => (
                           <Star key={i} size={12} className={i < log.rating ? "text-yellow-400 fill-yellow-400" : "text-slate-300"} />
                         ))}
                      </div>
                      {log.notes && (
                        <p className="text-xs text-slate-500 mt-2 border-t border-slate-200 pt-1 font-arabic">{log.notes}</p>
                      )}
                      {!selectedStudentId && (
                         <p className="text-xs text-blue-600 mt-1 font-arabic">
                            الطالب: {students.find(s => s.id === log.studentId)?.name}
                         </p>
                      )}
                   </div>
                 ))
               )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};