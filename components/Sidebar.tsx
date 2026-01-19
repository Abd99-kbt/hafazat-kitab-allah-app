import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, BookOpen, Calendar, Wand2, Settings as SettingsIcon, UserCircle, X, Baby, ScrollText, LogOut, Shield, Trophy } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Role } from '../types';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const location = useLocation();
  const { user, logout, appLogo } = useApp();

  const isActive = (path: string) => location.pathname === path;

  // Base Items for Teacher & Admin
  const navItems = [
    { path: '/', label: 'لوحة التحكم', icon: LayoutDashboard },
    { path: '/circles', label: 'إدارة الحلقات', icon: Users },
    { path: '/students', label: 'الطلاب', icon: UserCircle },
    { path: '/memorization', label: 'سجل الحفظ', icon: ScrollText },
    { path: '/attendance', label: 'الحضور والغياب', icon: Calendar },
    { path: '/points', label: 'نقاط والجوائز', icon: Trophy },
  ];

  // Admin Only Items
  if (user?.role === Role.ADMIN) {
    navItems.push(
      { path: '/parents', label: 'أولياء الأمور', icon: Baby },
      { path: '/users', label: 'المستخدمين والصلاحيات', icon: Shield },
      { path: '/smart-editor', label: 'المحرر الذكي', icon: Wand2 },
      { path: '/settings', label: 'الإعدادات', icon: SettingsIcon },
    );
  }

  return (
    <aside 
      className={`
        bg-slate-900 text-white w-64 h-screen fixed right-0 top-0 z-30 
        transform transition-transform duration-300 ease-in-out shadow-2xl
        ${isOpen ? 'translate-x-0' : 'translate-x-full'} 
        md:translate-x-0
        flex flex-col
      `}
    >
      <div className="p-6 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {appLogo ? (
             <img src={appLogo} alt="Logo" className="w-10 h-10 rounded-lg object-cover bg-white" />
          ) : (
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
              <BookOpen size={20} className="text-white" />
            </div>
          )}
          <div>
            <h1 className="font-bold text-lg leading-tight font-arabic">تطبيق حفظة كتاب الله</h1>
            <p className="text-xs text-slate-400">نظام إدارة الحلقات</p>
          </div>
        </div>
        <button onClick={onClose} className="md:hidden text-slate-400 hover:text-white">
          <X size={24} />
        </button>
      </div>

      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            onClick={onClose}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
              isActive(item.path)
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/20 translate-x-[-4px]'
                : 'text-slate-400 hover:bg-slate-800 hover:text-white hover:translate-x-[-2px]'
            }`}
          >
            <item.icon size={20} />
            <span className="font-medium font-arabic text-base">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800 space-y-2">
        <div className="bg-slate-800 rounded-xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald-900 flex items-center justify-center text-emerald-400 text-sm font-bold border-2 border-slate-700">
            {user?.name.charAt(0)}
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium text-white truncate font-arabic">{user?.name}</p>
            <p className="text-xs text-slate-400 truncate">{user?.email}</p>
          </div>
        </div>
        <button 
          onClick={logout}
          className="w-full flex items-center gap-2 justify-center p-2 text-red-400 hover:bg-slate-800 rounded-lg transition-colors font-arabic text-sm"
        >
          <LogOut size={16} />
          تسجيل خروج
        </button>
      </div>
    </aside>
  );
};
