import React, { useState } from 'react';
import { Search, Filter, MoreHorizontal, UserPlus, Phone, BookOpen, Trash2, Edit, X, Save, AlertTriangle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Student, Role } from '../types';

export const StudentsList: React.FC = () => {
  const { students, circles, addStudent, updateStudent, deleteStudent } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState<Partial<Student>>({
    name: '',
    circleId: '',
    juz: 0,
    attendance: '100%',
    status: 'نشط'
  });

  const filteredStudents = students.filter(s => {
    const matchesSearch = s.name.includes(searchTerm) || s.id.includes(searchTerm);
    const matchesStatus = statusFilter === 'ALL' || s.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleOpenModal = (student?: Student) => {
    if (student) {
      setEditingId(student.id);
      setFormData(student);
    } else {
      setEditingId(null);
      setFormData({
        name: '',
        circleId: circles[0]?.id || '',
        juz: 0,
        attendance: '100%',
        status: 'نشط',
        role: Role.STUDENT,
        parentId: 'parent_temp'
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      updateStudent(editingId, formData);
    } else {
      addStudent(formData as Student);
    }
    setIsModalOpen(false);
  };

  const confirmDelete = (id: string) => {
    setDeleteId(id);
  };

  const executeDelete = () => {
    if (deleteId) {
      deleteStudent(deleteId);
      setDeleteId(null);
    }
  };

  const getCircleName = (id: string) => circles.find(c => c.id === id)?.name || 'غير محدد';

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'نشط': return 'bg-emerald-100 text-emerald-800';
      case 'غير نشط': return 'bg-amber-100 text-amber-800';
      case 'متوقف': return 'bg-red-100 text-red-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 font-arabic">سجل الطلاب</h1>
          <p className="text-slate-500 mt-1">إدارة بيانات الطلاب المسجلين ومتابعة تقدمهم.</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:flex-none">
            <Filter className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="appearance-none bg-white border border-slate-200 text-slate-600 px-4 py-2 pr-10 rounded-lg hover:bg-slate-50 transition focus:outline-none focus:ring-2 focus:ring-emerald-500 font-arabic w-full md:w-auto cursor-pointer"
            >
              <option value="ALL">جميع الحالات</option>
              <option value="نشط">نشط</option>
              <option value="غير نشط">غير نشط</option>
              <option value="متوقف">متوقف</option>
            </select>
          </div>
          <button 
            onClick={() => handleOpenModal()}
            className="flex-1 md:flex-none bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition flex items-center justify-center gap-2"
          >
            <UserPlus size={18} />
            <span>إضافة طالب</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-4 border-b border-slate-100">
           <div className="relative max-w-md w-full">
             <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
             <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="بحث باسم الطالب..." 
                className="w-full pr-10 pl-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-arabic"
             />
           </div>
        </div>

        {/* Desktop & Mobile Responsive View */}
        <div className="overflow-x-auto">
          <table className="w-full text-right min-w-[800px] md:min-w-0">
            <thead className="bg-slate-50 text-slate-500 text-sm font-semibold font-arabic hidden md:table-header-group">
              <tr>
                <th className="px-6 py-4">اسم الطالب</th>
                <th className="px-6 py-4">الحلقة</th>
                <th className="px-6 py-4">مستوى الحفظ</th>
                <th className="px-6 py-4">نسبة الحضور</th>
                <th className="px-6 py-4">الحالة</th>
                <th className="px-6 py-4">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-slate-50 transition-colors flex flex-col md:table-row p-4 md:p-0 border-b md:border-none">
                  <td className="md:px-6 md:py-4 mb-2 md:mb-0">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold shrink-0">
                        {student.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-slate-900 font-arabic">{student.name}</p>
                        <p className="text-xs text-slate-500">#{student.id.substring(0,6)}</p>
                      </div>
                    </div>
                  </td>
                  <td className="md:px-6 md:py-4 text-slate-600 font-arabic mb-2 md:mb-0 flex justify-between md:table-cell">
                    <span className="md:hidden font-bold text-slate-400">الحلقة:</span>
                    {getCircleName(student.circleId)}
                  </td>
                  <td className="md:px-6 md:py-4 mb-2 md:mb-0 flex justify-between md:table-cell">
                     <span className="md:hidden font-bold text-slate-400">الحفظ:</span>
                     <div className="flex items-center gap-2">
                        <BookOpen size={16} className="text-emerald-500" />
                        <span className="text-slate-700 font-medium font-arabic">{student.juz} أجزاء</span>
                     </div>
                  </td>
                  <td className="md:px-6 md:py-4 mb-2 md:mb-0 flex justify-between md:table-cell">
                    <span className="md:hidden font-bold text-slate-400">الحضور:</span>
                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                      parseInt(student.attendance || '0') > 90 ? 'bg-green-100 text-green-700' : 
                      parseInt(student.attendance || '0') > 70 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {student.attendance}
                    </span>
                  </td>
                  <td className="md:px-6 md:py-4 mb-4 md:mb-0 flex justify-between md:table-cell">
                    <span className="md:hidden font-bold text-slate-400">الحالة:</span>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium font-arabic ${getStatusColor(student.status)}`}>
                      {student.status}
                    </span>
                  </td>
                  <td className="md:px-6 md:py-4 text-slate-400 flex justify-end gap-2 md:table-cell border-t md:border-none pt-2 md:pt-0">
                    <div className="flex gap-2 justify-end">
                      <button onClick={() => handleOpenModal(student)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg" title="تعديل">
                        <Edit size={18} />
                      </button>
                      <button onClick={() => confirmDelete(student.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg" title="حذف">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredStudents.length === 0 && (
            <div className="p-8 text-center text-slate-500 font-arabic">
              لا يوجد طلاب مطابقين للبحث
            </div>
          )}
        </div>
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h2 className="text-xl font-bold text-slate-800 font-arabic">
                {editingId ? 'تعديل بيانات الطالب' : 'إضافة طالب جديد'}
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-red-500">
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1 font-arabic">اسم الطالب</label>
                <input
                  required
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  placeholder="الاسم الثلاثي"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1 font-arabic">الحلقة</label>
                  <select
                    value={formData.circleId}
                    onChange={e => setFormData({...formData, circleId: e.target.value})}
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none font-arabic"
                  >
                    <option value="">اختر الحلقة</option>
                    {circles.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1 font-arabic">عدد الأجزاء</label>
                  <input
                    type="number"
                    min="0"
                    max="30"
                    value={formData.juz}
                    onChange={e => setFormData({...formData, juz: parseInt(e.target.value)})}
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1 font-arabic">الحالة</label>
                <div className="flex gap-4">
                  {['نشط', 'غير نشط', 'متوقف'].map(status => (
                    <label key={status} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="status"
                        checked={formData.status === status}
                        onChange={() => setFormData({...formData, status: status as any})}
                        className="text-emerald-600 focus:ring-emerald-500"
                      />
                      <span className="font-arabic">{status}</span>
                    </label>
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
              <h3 className="text-xl font-bold text-slate-900 mb-2 font-arabic">تأكيد الحذف</h3>
              <p className="text-slate-500 mb-6 font-arabic">
                هل أنت متأكد من أنك تريد حذف هذا الطالب نهائياً؟ لا يمكن التراجع عن هذا الإجراء.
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
                  نعم، احذف
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};