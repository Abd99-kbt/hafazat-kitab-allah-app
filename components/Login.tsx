import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { Lock, User, Baby, ShieldCheck } from 'lucide-react';
import { Role } from '../types';

export const Login: React.FC = () => {
  const { login } = useApp();
  const navigate = useNavigate();
  const [role, setRole] = useState<Role>(Role.ADMIN);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(username, role)) {
      if (role === Role.PARENT) {
        navigate('/parent-portal');
      } else {
        navigate('/');
      }
    } else {
      setError('اسم المستخدم أو كلمة المرور غير صحيحة');
    }
  };

  // Helper for quick demo login
  const demoLogin = (r: Role, u: string) => {
    setRole(r);
    setUsername(u);
    setPassword('123456'); // Dummy
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-emerald-600 p-8 text-center">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
            <Lock className="text-white" size={32} />
          </div>
          <h1 className="text-2xl font-bold text-white font-arabic">تسجيل الدخول</h1>
          <p className="text-emerald-100 mt-2 font-arabic">منصة حفظة كتاب الله لإدارة الحلقات</p>
        </div>

        {/* Role Selector */}
        <div className="flex p-2 gap-2 bg-slate-50 border-b border-slate-100">
          <button
            onClick={() => setRole(Role.ADMIN)}
            className={`flex-1 py-2 rounded-lg font-bold font-arabic text-sm flex items-center justify-center gap-2 transition-all ${
              role === Role.ADMIN ? 'bg-white shadow text-emerald-700' : 'text-slate-500 hover:bg-slate-100'
            }`}
          >
            <ShieldCheck size={16} />
            الإدارة / المعلم
          </button>
          <button
            onClick={() => setRole(Role.PARENT)}
            className={`flex-1 py-2 rounded-lg font-bold font-arabic text-sm flex items-center justify-center gap-2 transition-all ${
              role === Role.PARENT ? 'bg-white shadow text-emerald-700' : 'text-slate-500 hover:bg-slate-100'
            }`}
          >
            <Baby size={16} />
            ولي الأمر
          </button>
        </div>

        <form onSubmit={handleLogin} className="p-8 space-y-6">
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm text-center font-arabic border border-red-100">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1 font-arabic">
              {role === Role.ADMIN ? 'اسم المستخدم (admin)' : 'اسم المستخدم (مثل: abu_abdullah)'}
            </label>
            <div className="relative">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-4 pr-10 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none font-arabic"
                placeholder="اسم المستخدم"
                required
              />
              <User className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1 font-arabic">كلمة المرور</label>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-4 pr-10 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none font-arabic"
                placeholder="••••••••"
                required
              />
              <Lock className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-emerald-600 text-white py-3 rounded-xl font-bold font-arabic hover:bg-emerald-700 transition shadow-lg shadow-emerald-900/20"
          >
            دخول
          </button>

          {/* Quick Demo Links */}
          <div className="mt-6 pt-6 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-400 mb-3 font-arabic">تجربة سريعة (لأغراض العرض)</p>
            <div className="flex gap-2 justify-center">
              <button
                type="button"
                onClick={() => demoLogin(Role.ADMIN, 'admin')}
                className="text-xs bg-slate-100 px-3 py-1 rounded-full hover:bg-slate-200 text-slate-600 font-arabic"
              >
                مدير (admin)
              </button>
              <button
                type="button"
                onClick={() => demoLogin(Role.PARENT, 'abu_abdullah')}
                className="text-xs bg-slate-100 px-3 py-1 rounded-full hover:bg-slate-200 text-slate-600 font-arabic"
              >
                ولي أمر (abu_abdullah)
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};