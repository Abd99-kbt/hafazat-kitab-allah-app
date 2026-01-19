import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Users, UserPlus, Link as LinkIcon, Smartphone, Mail, Shield, Bell } from 'lucide-react';
import { Parent } from '../types';

export const ParentManager: React.FC = () => {
  const { parents, students, addParent, linkStudentToParent, notifications } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState<Partial<Parent>>({
    name: '',
    phone: '',
    email: '',
    username: '',
    role: 'PARENT' as any,
    studentIds: []
  });

  const [selectedParentLink, setSelectedParentLink] = useState<string>('');
  const [selectedStudentLink, setSelectedStudentLink] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addParent(formData as Parent);
    setIsModalOpen(false);
    setFormData({ name: '', phone: '', email: '', username: '', role: 'PARENT' as any, studentIds: [] });
  };

  const handleLink = () => {
    if (selectedParentLink && selectedStudentLink) {
      linkStudentToParent(selectedStudentLink, selectedParentLink);
      alert('تم ربط الطالب بولي الأمر بنجاح');
      setSelectedStudentLink('');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 font-arabic">أولياء الأمور</h1>
          <p className="text-slate-500 mt-1 font-arabic">إدارة حسابات الأهلي ومتابعة التواصل.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition flex items-center justify-center gap-2 font-arabic"
        >
          <UserPlus size={18} />
          إضافة ولي أمر
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         {/* Parent List */}
         <div className="lg:col-span-2 space-y-4">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
               <div className="p-4 border-b border-slate-100 font-bold text-slate-800 font-arabic">قائمة الحسابات المسجلة</div>
               <div className="overflow-x-auto">
                 <table className="w-full text-right">
                    <thead className="bg-slate-50 text-slate-500 text-sm font-arabic">
                       <tr>
                         <th className="p-4">الاسم</th>
                         <th className="p-4">معلومات الاتصال</th>
                         <th className="p-4">الأبناء</th>
                         <th className="p-4">اسم المستخدم</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                       {parents.map(parent => (
                         <tr key={parent.id} className="hover:bg-slate-50">
                            <td className="p-4 font-medium text-slate-800 font-arabic">{parent.name}</td>
                            <td className="p-4">
                               <div className="flex flex-col gap-1 text-sm text-slate-600">
                                  <div className="flex items-center gap-1"><Smartphone size={14}/> {parent.phone}</div>
                                  <div className="flex items-center gap-1"><Mail size={14}/> {parent.email}</div>
                               </div>
                            </td>
                            <td className="p-4">
                               <div className="flex flex-wrap gap-1">
                                  {parent.studentIds.map(sid => {
                                     const st = students.find(s => s.id === sid);
                                     return st ? (
                                       <span key={sid} className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded-full font-arabic">
                                         {st.name}
                                       </span>
                                     ) : null;
                                  })}
                                  {parent.studentIds.length === 0 && <span className="text-slate-400 text-xs font-arabic">لا يوجد</span>}
                               </div>
                            </td>
                            <td className="p-4">
                               <span className="bg-slate-100 text-slate-600 text-xs px-2 py-1 rounded font-mono">
                                 {parent.username}
                               </span>
                            </td>
                         </tr>
                       ))}
                    </tbody>
                 </table>
               </div>
            </div>

            {/* Link Student Section */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
               <h3 className="font-bold text-slate-800 mb-4 font-arabic flex items-center gap-2">
                 <LinkIcon size={20} className="text-blue-500" />
                 ربط طالب بولي أمر
               </h3>
               <div className="flex flex-col md:flex-row gap-4 items-end">
                  <div className="flex-1 w-full">
                     <label className="block text-sm text-slate-600 mb-1 font-arabic">ولي الأمر</label>
                     <select 
                       className="w-full p-2 border rounded-lg font-arabic"
                       value={selectedParentLink}
                       onChange={e => setSelectedParentLink(e.target.value)}
                     >
                       <option value="">اختر ولي الأمر</option>
                       {parents.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                     </select>
                  </div>
                  <div className="flex-1 w-full">
                     <label className="block text-sm text-slate-600 mb-1 font-arabic">الطالب</label>
                     <select 
                       className="w-full p-2 border rounded-lg font-arabic"
                       value={selectedStudentLink}
                       onChange={e => setSelectedStudentLink(e.target.value)}
                     >
                       <option value="">اختر الطالب</option>
                       {students.filter(s => !s.parentId).map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                     </select>
                  </div>
                  <button 
                    onClick={handleLink}
                    disabled={!selectedParentLink || !selectedStudentLink}
                    className="w-full md:w-auto px-6 py-2 bg-blue-600 text-white rounded-lg font-arabic disabled:bg-slate-300"
                  >
                    ربط
                  </button>
               </div>
            </div>
         </div>

         {/* Notifications Log */}
         <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 h-full flex flex-col">
               <div className="p-4 border-b border-slate-100 flex items-center gap-2">
                  <Bell className="text-amber-500" />
                  <h3 className="font-bold text-slate-800 font-arabic">سجل الإشعارات المرسلة</h3>
               </div>
               <div className="flex-1 overflow-y-auto p-4 space-y-3 max-h-[600px]">
                  {notifications.length === 0 ? (
                     <p className="text-center text-slate-400 py-8 font-arabic">لا توجد إشعارات مرسلة</p>
                  ) : (
                     notifications.map(notif => {
                        const parent = parents.find(p => p.id === notif.parentId);
                        const student = students.find(s => s.id === notif.studentId);
                        return (
                           <div key={notif.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-right">
                              <div className="flex justify-between text-xs text-slate-400 mb-1">
                                 <span>{notif.date}</span>
                                 <span className={notif.type === 'ABSENCE' ? 'text-red-500 font-bold' : 'text-blue-500'}>
                                   {notif.type === 'ABSENCE' ? 'غياب' : 'عام'}
                                 </span>
                              </div>
                              <p className="text-sm text-slate-800 font-arabic font-medium">{notif.message}</p>
                              <p className="text-xs text-slate-500 mt-1 font-arabic">
                                 إلى: {parent?.name} (عن الطالب: {student?.name})
                              </p>
                           </div>
                        );
                     })
                  )}
               </div>
            </div>
         </div>
      </div>

      {/* Add Parent Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
           <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl">
              <div className="p-6 border-b border-slate-100 flex justify-between">
                 <h2 className="text-xl font-bold font-arabic">إضافة حساب ولي أمر جديد</h2>
                 <button onClick={() => setIsModalOpen(false)}><Shield size={20} className="text-slate-400" /></button>
              </div>
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1 font-arabic">الاسم الكامل</label>
                    <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full p-2 border rounded-lg font-arabic" />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1 font-arabic">رقم الهاتف</label>
                        <input required type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full p-2 border rounded-lg" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1 font-arabic">البريد الإلكتروني</label>
                        <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full p-2 border rounded-lg" />
                    </div>
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1 font-arabic">اسم المستخدم (للدخول)</label>
                    <input required type="text" value={formData.username} onChange={e => setFormData({...formData, username: e.target.value})} className="w-full p-2 border rounded-lg bg-slate-50" />
                 </div>
                 <button type="submit" className="w-full py-2 bg-emerald-600 text-white rounded-lg font-bold font-arabic hover:bg-emerald-700">إنشاء الحساب</button>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};