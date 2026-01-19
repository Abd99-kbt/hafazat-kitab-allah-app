import React, { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, PieChart, Pie, Cell 
} from 'recharts';
import { Users, CheckCircle2, BookOpen, TrendingUp, CheckSquare, Plus, Trash2, Square } from 'lucide-react';
import { useApp } from '../context/AppContext';

const attendanceData = [
  { name: 'السبت', present: 85, absent: 15 },
  { name: 'الأحد', present: 88, absent: 12 },
  { name: 'الاثنين', present: 92, absent: 8 },
  { name: 'الثلاثاء', present: 90, absent: 10 },
  { name: 'الأربعاء', present: 85, absent: 15 },
  { name: 'الخميس', present: 95, absent: 5 },
  { name: 'الجمعة', present: 60, absent: 40 },
];

const progressData = [
  { name: 'الأسبوع 1', pages: 120 },
  { name: 'الأسبوع 2', pages: 145 },
  { name: 'الأسبوع 3', pages: 130 },
  { name: 'الأسبوع 4', pages: 160 },
];

const COLORS = ['#10B981', '#F59E0B', '#EF4444', '#3B82F6'];
const PIE_DATA = [
  { name: 'متميز', value: 45 },
  { name: 'جيد جداً', value: 30 },
  { name: 'متوسط', value: 15 },
  { name: 'يحتاج تحسين', value: 10 },
];

const StatCard = ({ title, value, sub, icon: Icon, color }: any) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-start justify-between">
    <div>
      <p className="text-slate-500 text-sm font-medium mb-1 font-arabic">{title}</p>
      <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
      <p className={`text-xs mt-2 font-arabic ${sub.includes('+') ? 'text-emerald-600' : 'text-slate-400'}`}>
        {sub}
      </p>
    </div>
    <div className={`p-3 rounded-xl ${color}`}>
      <Icon size={24} className="text-white" />
    </div>
  </div>
);

const TodoWidget = () => {
  const { tasks, addTask, toggleTask, deleteTask } = useApp();
  const [newTaskText, setNewTaskText] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTaskText.trim()) {
      addTask(newTaskText);
      setNewTaskText('');
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-full flex flex-col">
      <div className="flex items-center gap-2 mb-4">
        <CheckSquare className="text-emerald-600" size={20} />
        <h3 className="font-bold text-slate-800 font-arabic">مهامي اليومية</h3>
      </div>
      
      <form onSubmit={handleAdd} className="mb-4 relative">
        <input
          type="text"
          value={newTaskText}
          onChange={(e) => setNewTaskText(e.target.value)}
          placeholder="أضف مهمة جديدة..."
          className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 font-arabic text-sm"
        />
        <button 
          type="submit"
          className="absolute left-1 top-1/2 -translate-y-1/2 p-1.5 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition"
        >
          <Plus size={14} />
        </button>
      </form>

      <div className="flex-1 overflow-y-auto space-y-2 max-h-[250px] pr-1">
        {tasks.length === 0 ? (
          <p className="text-center text-slate-400 text-sm py-4 font-arabic">لا توجد مهام حالياً</p>
        ) : (
          tasks.map(task => (
            <div key={task.id} className="group flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 transition border border-transparent hover:border-slate-100">
              <div className="flex items-center gap-3 overflow-hidden">
                <button 
                  onClick={() => toggleTask(task.id)}
                  className={`shrink-0 transition-colors ${task.completed ? 'text-emerald-500' : 'text-slate-300 hover:text-emerald-500'}`}
                >
                  {task.completed ? <CheckCircle2 size={18} /> : <Square size={18} />}
                </button>
                <span className={`text-sm font-arabic truncate ${task.completed ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                  {task.text}
                </span>
              </div>
              <button 
                onClick={() => deleteTask(task.id)}
                className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-red-500 transition p-1"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export const Dashboard: React.FC = () => {
  const { students } = useApp();

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 font-arabic">لوحة التحكم</h1>
          <p className="text-slate-500 mt-1 font-arabic">أهلاً بك في تطبيق حفظة كتاب الله.</p>
        </div>
        <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition font-arabic w-full md:w-auto">
          إصدار تقرير
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="إجمالي الطلاب" 
          value={students.length} 
          sub="+12% هذا الشهر" 
          icon={Users} 
          color="bg-blue-500" 
        />
        <StatCard 
          title="نسبة الحضور" 
          value="92%" 
          sub="+2.4% عن الأسبوع الماضي" 
          icon={CheckCircle2} 
          color="bg-emerald-500" 
        />
        <StatCard 
          title="عدد الختمات" 
          value="24" 
          sub="سجلت هذا العام" 
          icon={BookOpen} 
          color="bg-amber-500" 
        />
        <StatCard 
          title="الأداء العام" 
          value="جيد" 
          sub="التقييم الكلي للحلقات" 
          icon={TrendingUp} 
          color="bg-indigo-500" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="font-bold text-slate-800 mb-6 font-arabic">ملخص الحضور الأسبوعي</h3>
          <div className="h-72" style={{ direction: 'ltr' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} 
                />
                <Bar dataKey="present" fill="#10B981" radius={[4, 4, 0, 0]} barSize={30} />
                <Bar dataKey="absent" fill="#F1F5F9" radius={[4, 4, 0, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="font-bold text-slate-800 mb-6 font-arabic">تقدم الحفظ (عدد الصفحات)</h3>
          <div className="h-72" style={{ direction: 'ltr' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={progressData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <Tooltip 
                   contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} 
                />
                <Line type="monotone" dataKey="pages" stroke="#3B82F6" strokeWidth={3} dot={{r: 4, fill: '#3B82F6', strokeWidth: 2, stroke: '#fff'}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="font-bold text-slate-800 mb-4 font-arabic">توزيع مستويات الطلاب</h3>
             <div className="h-64" style={{ direction: 'ltr' }}>
               <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                   <Pie
                     data={PIE_DATA}
                     cx="50%"
                     cy="50%"
                     innerRadius={60}
                     outerRadius={80}
                     paddingAngle={5}
                     dataKey="value"
                   >
                     {PIE_DATA.map((entry, index) => (
                       <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                     ))}
                   </Pie>
                   <Tooltip />
                 </PieChart>
               </ResponsiveContainer>
             </div>
             <div className="flex flex-wrap justify-center gap-4 mt-4">
                {PIE_DATA.map((entry, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{backgroundColor: COLORS[index % COLORS.length]}}></div>
                    <span className="text-xs text-slate-500 font-arabic">{entry.name}</span>
                  </div>
                ))}
             </div>
         </div>

         {/* To-Do List Widget */}
         <div className="lg:col-span-1">
            <TodoWidget />
         </div>

         <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="font-bold text-slate-800 mb-4 font-arabic">النشاطات الأخيرة</h3>
            <div className="space-y-4">
               {[1, 2, 3].map((i) => (
                 <div key={i} className="flex items-center gap-4 p-3 hover:bg-slate-50 rounded-xl transition-colors">
                    <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold shrink-0">
                       ط{i}
                    </div>
                    <div className="flex-1">
                       <p className="text-sm font-medium text-slate-800 font-arabic">أتم الطالب أحمد حفظ الجزء 30</p>
                       <p className="text-xs text-slate-400 font-arabic">منذ ساعتين • حلقة النور</p>
                    </div>
                 </div>
               ))}
               <div className="text-center pt-2">
                  <button className="text-xs text-emerald-600 font-bold font-arabic hover:underline">عرض المزيد</button>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};