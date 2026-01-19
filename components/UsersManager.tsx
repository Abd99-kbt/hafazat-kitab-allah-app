import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Role, Staff, Parent } from '../types';
import { Shield, Users, Baby, UserCog, Plus, Search, Edit, Trash2, Key, Check } from 'lucide-react';

export const UsersManager: React.FC = () => {
  const { staff, parents, addStaff, updateStaff, deleteStaff, addParent, updateParent, deleteParent } = useApp();
  const [activeTab, setActiveTab] = useState<'ALL' | Role.ADMIN | Role.TEACHER | Role.PARENT>('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // State for Add/Edit
  const [editingUser, setEditingUser] = useState<Staff | Parent | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    phone: '',
    role: Role.TEACHER,
    password: ''
  });

  // Combine lists for view
  const allUsers = [
    ...staff.map(s => ({ ...s, type: 'STAFF' })),
    ...parents.map(p => ({ ...p, type: 'PARENT' }))
  ];

  const filteredUsers = allUsers.filter(user => {
    const matchesTab = activeTab === 'ALL' || user.role === activeTab;
    const matchesSearch = 
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      user.username?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const handleOpenModal = (user?: Staff | Parent) => {
    if (user) {
      setEditingUser(user);
      setFormData({
        name: user.name,
        username: user.username || '',
        email: user.email,
        phone: 'phone' in user ? user.phone : '',
        role: user.role as any, // Cast for simplicity in form
        password: '' // Don't show password
      });
    } else {
      setEditingUser(null);
      setFormData({
        name: '',
        username: '',
        email: '',
        phone: '',
        role: Role.TEACHER,
        password: ''
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Determine if we are saving a Staff or Parent based on Role
    if (formData.role === Role.PARENT) {
      const parentData: any = {
        name: formData.name,
        username: formData.username,
        email: formData.email,
        phone: formData.phone,
        role: Role.PARENT,
        studentIds: editingUser && 'studentIds' in editingUser ? editingUser.studentIds : []
      };
      
      if (editingUser && 'studentIds' in editingUser) {
        updateParent(editingUser.id, parentData);
      } else {
        addParent(parentData);
      }
    } else {
      // Admin or Teacher
      const staffData: any = {
        name: formData.name,
        username: formData.username,
        email: formData.email,
        phone: formData.phone,
        role: formData.role
      };
      
      if (editingUser && !('studentIds' in editingUser)) {
        updateStaff(editingUser.id, staffData);
      } else {
        addStaff(staffData);
      }
    }
    setIsModalOpen(false);
  };

  const handleDelete = (user: Staff | Parent) => {
    if (confirm('هل أنت متأكد من حذف هذا المستخدم؟')) {
       if (user.role === Role.PARENT) {
         deleteParent(user.id);
       } else {
         deleteStaff(user.id);
       }
    }
  };

  const getRoleBadge = (role: Role) => {
    switch(role) {
      case Role.ADMIN: return <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded text-xs font-bold font-arabic">مسؤول النظام</span>;
      case Role.TEACHER: return <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-bold font-arabic">معلم حلقة</span>;
      case Role.PARENT: return <span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded text-xs font-bold font-arabic">ولي أمر</span>;
      default: return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 font-arabic">إدارة المستخدمين والصلاحيات</h1>
          <p className="text-slate-500 mt-1 font-arabic">التحكم في جميع حسابات النظام: الإداريين، المعلمين، والأهالي.</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition flex items-center justify-center gap-2 font-arabic"
        >
          <Plus size={18} />
          إضافة مستخدم
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {[
          { id: 'ALL', label: 'الكل', icon: Users },
          { id: Role.ADMIN, label: 'الإداريين', icon: Shield },
          { id: Role.TEACHER, label: 'المعلمين', icon: UserCog },
          { id: Role.PARENT, label: 'أولياء الأمور', icon: Baby },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all font-arabic whitespace-nowrap ${
              activeTab === tab.id 
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/20' 
                : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            <tab.icon size={18} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Filter */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
        <div className="relative">
           <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
           <input 
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="بحث بالاسم، البريد الإلكتروني، أو اسم المستخدم..."
              className="w-full pr-10 pl-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-arabic"
           />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead className="bg-slate-50 text-slate-500 text-sm font-arabic">
              <tr>
                <th className="p-4">الاسم</th>
                <th className="p-4">الدور (الصلاحية)</th>
                <th className="p-4">معلومات الدخول</th>
                <th className="p-4">الاتصال</th>
                <th className="p-4">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold">
                        {user.name.charAt(0)}
                      </div>
                      <span className="font-bold text-slate-800 font-arabic">{user.name}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    {getRoleBadge(user.role)}
                  </td>
                  <td className="p-4">
                     <div className="flex flex-col gap-1">
                        <span className="text-sm font-mono bg-slate-100 w-fit px-2 rounded text-slate-700">{user.username}</span>
                        <span className="text-xs text-slate-400 flex items-center gap-1"><Key size={10}/> ********</span>
                     </div>
                  </td>
                  <td className="p-4 text-sm text-slate-600">
                    <div className="font-arabic">{user.email}</div>
                    <div className="font-arabic text-xs text-slate-400">{'phone' in user ? user.phone : '-'}</div>
                  </td>
                  <td className="p-4">
                     <div className="flex gap-2">
                        <button onClick={() => handleOpenModal(user)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">
                           <Edit size={18} />
                        </button>
                        <button onClick={() => handleDelete(user)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                           <Trash2 size={18} />
                        </button>
                     </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredUsers.length === 0 && (
            <div className="p-8 text-center text-slate-400 font-arabic">لا يوجد مستخدمين مطابقين للبحث</div>
          )}
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
           <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl animate-in fade-in zoom-in duration-200">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                 <h2 className="text-xl font-bold font-arabic">{editingUser ? 'تعديل بيانات المستخدم' : 'إضافة مستخدم جديد'}</h2>
                 <button onClick={() => setIsModalOpen(false)}><Plus className="rotate-45 text-slate-400 hover:text-red-500 transition" size={24}/></button>
              </div>
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                 <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                       <label className="block text-sm font-medium text-slate-700 mb-1 font-arabic">نوع المستخدم (الصلاحية)</label>
                       <select 
                         value={formData.role} 
                         onChange={e => setFormData({...formData, role: e.target.value as Role})}
                         className="w-full p-2 border rounded-lg font-arabic bg-slate-50"
                         disabled={!!editingUser} // Disable changing role on edit to avoid complexity
                       >
                          <option value={Role.ADMIN}>مسؤول نظام (Admin)</option>
                          <option value={Role.TEACHER}>معلم حلقة (Teacher)</option>
                          <option value={Role.PARENT}>ولي أمر (Parent)</option>
                       </select>
                       <p className="text-xs text-slate-400 mt-1 font-arabic">
                         {formData.role === Role.ADMIN ? 'صلاحيات كاملة للوصول لجميع الأقسام.' :
                          formData.role === Role.TEACHER ? 'إدارة الحلقات والطلاب والحضور فقط.' :
                          'الوصول لبوابة ولي الأمر لمتابعة الأبناء فقط.'}
                       </p>
                    </div>

                    <div className="col-span-2">
                       <label className="block text-sm font-medium text-slate-700 mb-1 font-arabic">الاسم الكامل</label>
                       <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full p-2 border rounded-lg font-arabic" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1 font-arabic">اسم المستخدم</label>
                        <input required type="text" value={formData.username} onChange={e => setFormData({...formData, username: e.target.value})} className="w-full p-2 border rounded-lg" dir="ltr" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1 font-arabic">كلمة المرور</label>
                        <input type="password" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} placeholder={editingUser ? "ترك فارغاً للإبقاء" : ""} className="w-full p-2 border rounded-lg" dir="ltr" />
                    </div>

                    <div className="col-span-2">
                       <label className="block text-sm font-medium text-slate-700 mb-1 font-arabic">البريد الإلكتروني</label>
                       <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full p-2 border rounded-lg" dir="ltr" />
                    </div>

                    <div className="col-span-2">
                       <label className="block text-sm font-medium text-slate-700 mb-1 font-arabic">رقم الهاتف</label>
                       <input type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full p-2 border rounded-lg" dir="ltr" />
                    </div>
                 </div>

                 <button type="submit" className="w-full py-3 bg-emerald-600 text-white rounded-xl font-bold font-arabic hover:bg-emerald-700 flex items-center justify-center gap-2">
                    <Check size={20} />
                    حفظ البيانات
                 </button>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};