import React, { useState } from 'react';
import { Users, Clock, Calendar, Plus, Search, X, Save, Edit, Trash2, AlertTriangle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Circle } from '../types';

const DAYS_OF_WEEK = [
  'السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'
];

export const CirclesList: React.FC = () => {
  const { circles, students, addCircle, updateCircle, deleteCircle } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState<Partial<Circle>>({
    name: '',
    teacherName: '',
    teacherId: 't_new', // Placeholder
    schedule: '',
    maxStudents: 15,
    days: ''
  });

  const [selectedDays, setSelectedDays] = useState<string[]>([]);

  // Calculate actual student counts for display
  const getStudentCount = (circleId: string) => {
    return students.filter(s => s.circleId === circleId).length;
  };

  const filteredCircles = circles.filter(c => 
    c.name.includes(searchTerm) || c.teacherName?.includes(searchTerm)
  );

  const handleOpenModal = (circle?: Circle) => {
    if (circle) {
      setEditingId(circle.id);
      setFormData(circle);
      setSelectedDays(circle.days.split('، '));
    } else {
      setEditingId(null);
      setFormData({
        name: '',
        teacherName: '',
        teacherId: `t_${Date.now()}`,
        schedule: '',
        maxStudents: 15,
        days: ''
      });
      setSelectedDays([]);
    }
    setIsModalOpen(true);
  };

  const handleDayToggle = (day: string) => {
    setSelectedDays(prev => 
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalData = {
      ...formData,
      days: selectedDays.join('، ')
    };

    if (editingId) {
      updateCircle(editingId, finalData);
    } else {
      addCircle(finalData as Circle);
    }
    setIsModalOpen(false);
  };

  const executeDelete = () => {
    if (deleteId) {
      deleteCircle(deleteId);
      setDeleteId(null);
    }
  };

  return (
    <div className="space-y-6">
       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 font-arabic">الحلقات القرآنية</h1>
          <p className="text-slate-500 mt-1 font-arabic">إدارة الحلقات وجداول التحفيظ.</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
             <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
             <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="بحث عن حلقة..." 
                className="w-full pr-10 pl-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-arabic"
             />
          </div>
          <button 
            onClick={() => handleOpenModal()}
            className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition flex items-center justify-center gap-2 font-arabic whitespace-nowrap"
          >
            <Plus size={18} />
            إضافة حلقة
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCircles.map(circle => {
          const currentCount = getStudentCount(circle.id);
          const progress = (currentCount / circle.maxStudents) * 100;
          
          return (
            <div key={circle.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
              <div className="flex justify-between items-start mb-4">
                <div className="bg-emerald-100 text-emerald-700 p-3 rounded-xl">
                  <Users size={24} />
                </div>
                <div className="flex gap-1 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
                   <button onClick={() => handleOpenModal(circle)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">
                      <Edit size={18} />
                   </button>
                   <button onClick={() => setDeleteId(circle.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                      <Trash2 size={18} />
                   </button>
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-slate-800 mb-2 font-arabic">{circle.name}</h3>
              <p className="text-slate-500 text-sm mb-4 font-arabic">المعلم: <span className="text-slate-800 font-medium">{circle.teacherName}</span></p>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Clock size={16} />
                  <span className="font-arabic" dir="ltr">{circle.schedule}</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-slate-600">
                  <Calendar size={16} className="mt-0.5 shrink-0" />
                  <span className="font-arabic leading-relaxed">{circle.days}</span>
                </div>
              </div>

              <div className="mt-auto">
                <div className="flex justify-between text-sm mb-2 font-arabic">
                  <span className="text-slate-500">الاستيعاب</span>
                  <span className={`font-bold ${currentCount >= circle.maxStudents ? 'text-red-500' : 'text-emerald-600'}`}>
                    {currentCount}/{circle.maxStudents}
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-500 ${currentCount >= circle.maxStudents ? 'bg-red-500' : 'bg-emerald-500'}`} 
                    style={{ width: `${Math.min(progress, 100)}%` }}
                  ></div>
                </div>
              </div>
            </div>
          );
        })}
        
        {filteredCircles.length === 0 && (
           <div className="col-span-full py-12 text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                 <Search className="text-slate-400" />
              </div>
              <p className="text-slate-500 font-arabic">لا توجد حلقات مطابقة للبحث</p>
           </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h2 className="text-xl font-bold text-slate-800 font-arabic">
                {editingId ? 'تعديل بيانات الحلقة' : 'إضافة حلقة جديدة'}
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-red-500">
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1 font-arabic">اسم الحلقة</label>
                <input
                  required
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none font-arabic"
                  placeholder="مثال: حلقة عثمان بن عفان"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1 font-arabic">اسم المعلم</label>
                <input
                  required
                  type="text"
                  value={formData.teacherName}
                  onChange={e => setFormData({...formData, teacherName: e.target.value})}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none font-arabic"
                  placeholder="اسم الشيخ المسؤول"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1 font-arabic">الوقت</label>
                  <input
                    type="text"
                    value={formData.schedule}
                    onChange={e => setFormData({...formData, schedule: e.target.value})}
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    placeholder="16:00 - 18:00"
                    dir="ltr"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1 font-arabic">الحد الأقصى للطلاب</label>
                  <input
                    type="number"
                    min="1"
                    value={formData.maxStudents}
                    onChange={e => setFormData({...formData, maxStudents: parseInt(e.target.value)})}
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2 font-arabic">أيام الدوام</label>
                <div className="flex flex-wrap gap-2">
                  {DAYS_OF_WEEK.map(day => (
                    <button
                      key={day}
                      type="button"
                      onClick={() => handleDayToggle(day)}
                      className={`px-3 py-1 rounded-full text-xs font-bold transition-all font-arabic border ${
                        selectedDays.includes(day)
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-white text-slate-600 border-slate-200 hover:border-emerald-300'
                      }`}
                    >
                      {day}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-4 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 font-bold font-arabic"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 font-bold font-arabic flex items-center justify-center gap-2"
                >
                  <Save size={18} />
                  حفظ البيانات
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl animate-in fade-in zoom-in duration-200 overflow-hidden">
            <div className="p-6 text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="text-red-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2 font-arabic">حذف الحلقة</h3>
              <p className="text-slate-500 mb-6 font-arabic">
                هل أنت متأكد من حذف هذه الحلقة؟ سيتم إلغاء ربط الطلاب المسجلين بها، ولكن لن يتم حذف بيانات الطلاب.
              </p>
              <div className="flex gap-3 justify-center">
                <button 
                  onClick={() => setDeleteId(null)}
                  className="px-6 py-2 border border-slate-200 rounded-xl text-slate-700 font-medium hover:bg-slate-50 font-arabic"
                >
                  إلغاء
                </button>
                <button 
                  onClick={executeDelete}
                  className="px-6 py-2 bg-red-600 rounded-xl text-white font-medium hover:bg-red-700 shadow-lg shadow-red-900/20 font-arabic"
                >
                  تأكيد الحذف
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};