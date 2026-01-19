import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, UserCircle, Calendar, Baby } from 'lucide-react';

export const MobileNavBar: React.FC = () => {
  const navItems = [
    { path: '/', icon: LayoutDashboard, label: 'الرئيسية' },
    { path: '/attendance', icon: Calendar, label: 'الحضور' },
    { path: '/circles', icon: Users, label: 'الحلقات' },
    { path: '/students', icon: UserCircle, label: 'الطلاب' },
    { path: '/parents', icon: Baby, label: 'الأهل' },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-4 py-2 z-40 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] pb-safe">
      <div className="flex justify-between items-center max-w-md mx-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-200
              ${isActive 
                ? 'text-emerald-600 scale-105 font-bold' 
                : 'text-slate-400 hover:text-slate-600'}
            `}
          >
            <item.icon size={22} strokeWidth={2.5} />
            <span className="text-[10px] font-arabic">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </div>
  );
};