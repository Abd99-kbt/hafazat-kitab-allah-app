import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { BookOpen, Calendar, Bell, ChevronLeft, Star, LogOut, Baby, TrendingUp, Award, ClipboardList, CheckCircle2, Trophy, History } from 'lucide-react';
import { Role } from '../types';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

export const ParentPortal: React.FC = () => {
  const { user, parents, students, memorizationLogs, notifications, attendanceRecords, assignments, toggleAssignmentCompletion, pointsLogs, logout } = useApp();
  
  // Find current parent data based on logged in user
  const currentParent = parents.find(p => p.id === user?.id);
  const myChildren = currentParent ? students.filter(s => currentParent.studentIds.includes(s.id)) : [];
  const myNotifications = currentParent ? notifications.filter(n => n.parentId === currentParent.id) : [];

  const [activeChildId, setActiveChildId] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'HOMEWORK' | 'ACHIEVEMENTS' | 'POINTS'>('OVERVIEW');

  useEffect(() => {
    if (myChildren.length > 0 && !activeChildId) {
      setActiveChildId(myChildren[0].id);
    }
  }, [myChildren, activeChildId]);

  if (!user || user.role !== Role.PARENT || !currentParent) {
    return (
      <div className="p-8 text-center text-red-500 font-arabic">
        خطأ: لا يوجد صلاحية وصول لهذا القسم.
      </div>
    );
  }

  const activeChild = myChildren.find(c => c.id === activeChildId);
  
  // Calculate Stats for Active Child
  const childLogs = activeChild ? memorizationLogs.filter(l => l.studentId === activeChild.id) : [];
  const childAttendance = activeChild ? attendanceRecords.filter(r => r.studentId === activeChild.id) : [];
  const childAssignments = activeChild ? assignments.filter(a => a.studentId === activeChild.id) : [];
  const childPointsLogs = activeChild ? pointsLogs.filter(p => p.studentId === activeChild.id) : [];
  
  const presentCount = childAttendance.filter(r => r.status === 'PRESENT').length;
  const absentCount = childAttendance.filter(r => r.status === 'ABSENT').length;
  const totalAttendanceRecorded = childAttendance.length;
  const attendanceRate = totalAttendanceRecorded > 0 ? Math.round((presentCount / totalAttendanceRecorded) * 100) : 0;
  
  const lastLog = childLogs.length > 0 ? childLogs[0] : null;

  // Prepare Chart Data
  const chartData = [...childLogs]
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map(log => ({
      date: log.date.split('-').slice(1).join('/'), // MM/DD
      rating: log.rating,
      verses: log.versesTo - log.versesFrom + 1
    }));

  // Mock Achievements Calculation
  const achievements = [];
  if (activeChild) {
     if (activeChild.points >= 100) achievements.push({ id: 5, title: 'المئوية الأولى', icon: '💯', desc: 'جمع 100 نقطة' });
     if (activeChild.juz && activeChild.juz >= 1) achievements.push({ id: 1, title: 'إتمام الجزء الأول', icon: '🥇', desc: 'حفظ جزء كامل من القرآن' });
     if (attendanceRate >= 90) achievements.push({ id: 2, title: 'نجم الحضور', icon: '⭐', desc: 'نسبة حضور تتجاوز 90%' });
     if (childLogs.filter(l => l.rating === 5).length >= 5) achievements.push({ id: 3, title: 'قارئ متميز', icon: '👑', desc: 'الحصول على 5 تقييمات ممتازة' });
     achievements.push({ id: 4, title: 'بداية الرحلة', icon: '🚀', desc: 'التسجيل في الحلقات' });
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 font-arabic">مرحباً، {currentParent.name}</h1>
          <p className="text-slate-500 text-sm font-arabic">بوابة متابعة الأبناء</p>
        </div>
        <button 
          onClick={logout}
          className="bg-red-50 text-red-600 px-4 py-2 rounded-lg hover:bg-red-100 transition flex items-center gap-2 font-arabic text-sm"
        >
          <LogOut size={16} />
          تسجيل خروج
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Sidebar / Children List */}
        <div className="lg:col-span-1 space-y-6">
           <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
             <div className="p-4 bg-slate-50 border-b border-slate-100 font-bold text-slate-700 font-arabic">
               الأبناء
             </div>
             <div className="p-2 space-y-2">
               {myChildren.map(child => (
                 <button
                   key={child.id}
                   onClick={() => setActiveChildId(child.id)}
                   className={`w-full p-3 rounded-xl flex items-center justify-between transition-all ${
                     activeChildId === child.id 
                       ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/20' 
                       : 'hover:bg-slate-50 text-slate-700'
                   }`}
                 >
                   <div className="flex items-center gap-3">
                     <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${activeChildId === child.id ? 'bg-white/20' : 'bg-slate-100 text-slate-600'}`}>
                       {child.name.charAt(0)}
                     </div>
                     <div className="text-right">
                       <div className="font-bold font-arabic">{child.name}</div>
                       <div className={`text-xs ${activeChildId === child.id ? 'text-emerald-100' : 'text-slate-400'}`}>
                         {child.points || 0} نقطة
                       </div>
                     </div>
                   </div>
                   <ChevronLeft size={16} className={activeChildId === child.id ? 'text-white' : 'text-slate-300'} />
                 </button>
               ))}
               {myChildren.length === 0 && (
                 <div className="p-4 text-center text-slate-400 font-arabic">لا يوجد أبناء مرتبطين بهذا الحساب</div>
               )}
             </div>
           </div>

           {/* Notifications */}
           <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="p-4 bg-slate-50 border-b border-slate-100 font-bold text-slate-700 flex items-center gap-2 font-arabic">
                <Bell size={18} />
                الإشعارات
              </div>
              <div className="max-h-[300px] overflow-y-auto">
                {myNotifications.length === 0 ? (
                  <div className="p-6 text-center text-slate-400 font-arabic">لا توجد إشعارات جديدة</div>
                ) : (
                  myNotifications.map(notif => (
                    <div key={notif.id} className="p-4 border-b border-slate-50 hover:bg-slate-50 transition-colors">
                      <div className="flex justify-between items-start mb-1">
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                           notif.type === 'ABSENCE' ? 'bg-red-100 text-red-600' : 
                           notif.type === 'REWARD' ? 'bg-yellow-100 text-yellow-700' : 
                           'bg-blue-100 text-blue-600'
                        }`}>
                          {notif.type === 'ABSENCE' ? 'غياب' : notif.type === 'REWARD' ? 'مكافأة' : 'عام'}
                        </span>
                        <span className="text-[10px] text-slate-400">{notif.date}</span>
                      </div>
                      <p className="text-sm text-slate-700 font-arabic leading-relaxed">{notif.message}</p>
                    </div>
                  ))
                )}
              </div>
           </div>
        </div>

        {/* Child Details */}
        <div className="lg:col-span-2 space-y-6">
          {activeChild ? (
            <>
              {/* Tabs Navigation */}
              <div className="bg-white p-1 rounded-xl border border-slate-100 flex gap-1 shadow-sm overflow-x-auto">
                 {[
                   { id: 'OVERVIEW', label: 'نظرة عامة', icon: TrendingUp },
                   { id: 'POINTS', label: 'النقاط', icon: Trophy },
                   { id: 'HOMEWORK', label: 'الواجبات', icon: ClipboardList },
                   { id: 'ACHIEVEMENTS', label: 'الإنجازات', icon: Award }
                 ].map(tab => (
                   <button
                     key={tab.id}
                     onClick={() => setActiveTab(tab.id as any)}
                     className={`flex-1 min-w-[100px] py-2 rounded-lg flex items-center justify-center gap-2 font-arabic transition-all text-sm font-bold ${
                       activeTab === tab.id 
                         ? 'bg-emerald-600 text-white shadow' 
                         : 'text-slate-500 hover:bg-slate-50'
                     }`}
                   >
                     <tab.icon size={16} />
                     {tab.label}
                   </button>
                 ))}
              </div>

              {/* OVERVIEW TAB */}
              {activeTab === 'OVERVIEW' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
                  {/* Stats Cards */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                     <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 text-center">
                        <div className="text-xs text-slate-500 font-arabic mb-1">نقاط الطالب</div>
                        <div className="text-xl font-bold text-yellow-500">{activeChild.points || 0}</div>
                     </div>
                     <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 text-center">
                        <div className="text-xs text-slate-500 font-arabic mb-1">مرات الغياب</div>
                        <div className="text-xl font-bold text-red-600">{absentCount}</div>
                     </div>
                     <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 text-center">
                        <div className="text-xs text-slate-500 font-arabic mb-1">نسبة الحضور</div>
                        <div className={`text-xl font-bold ${attendanceRate > 90 ? 'text-emerald-600' : 'text-amber-600'}`}>
                          {attendanceRate}%
                        </div>
                     </div>
                     <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 text-center">
                        <div className="text-xs text-slate-500 font-arabic mb-1">آخر تقييم</div>
                        <div className="text-xl font-bold text-blue-500 flex items-center justify-center gap-1">
                          {lastLog ? lastLog.rating : '-'}<Star size={16} fill="currentColor" />
                        </div>
                     </div>
                  </div>

                  {/* Progress Chart */}
                  <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden p-4">
                    <div className="flex items-center gap-2 mb-4">
                       <TrendingUp className="text-emerald-600" size={20} />
                       <h3 className="font-bold text-slate-800 font-arabic">مؤشر الأداء والتقييم</h3>
                    </div>
                    <div className="h-64" style={{ direction: 'ltr' }}>
                      {chartData.length > 0 ? (
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={chartData}>
                            <defs>
                              <linearGradient id="colorRating" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10B981" stopOpacity={0.8}/>
                                <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                            <YAxis domain={[0, 5]} axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                            <Tooltip 
                              contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} 
                            />
                            <Area type="monotone" dataKey="rating" stroke="#10B981" fillOpacity={1} fill="url(#colorRating)" />
                          </AreaChart>
                        </ResponsiveContainer>
                      ) : (
                        <div className="h-full flex items-center justify-center text-slate-400 font-arabic">
                          لا توجد بيانات كافية لعرض الرسم البياني
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Progress Log */}
                  <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-4 border-b border-slate-100 flex justify-between items-center">
                       <h3 className="font-bold text-slate-800 font-arabic flex items-center gap-2">
                         <BookOpen size={20} className="text-emerald-600" />
                         سجل الحفظ والمراجعة
                       </h3>
                    </div>
                    <div className="divide-y divide-slate-100">
                       {childLogs.length === 0 ? (
                         <div className="p-8 text-center text-slate-400 font-arabic">لا توجد سجلات حفظ مسجلة</div>
                       ) : (
                         childLogs.map(log => (
                           <div key={log.id} className="p-4 hover:bg-slate-50 transition-colors">
                              <div className="flex justify-between items-start mb-2">
                                 <div className="flex items-center gap-2">
                                   <span className={`text-xs px-2 py-1 rounded-md font-bold ${log.type === 'NEW' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                                     {log.type === 'NEW' ? 'حفظ جديد' : 'مراجعة'}
                                   </span>
                                   <span className="font-bold text-slate-800 font-arabic">سورة {log.surah}</span>
                                 </div>
                                 <span className="text-xs text-slate-400 flex items-center gap-1">
                                   <Calendar size={12} /> {log.date}
                                 </span>
                              </div>
                              <div className="flex justify-between items-center text-sm">
                                 <span className="text-slate-600 font-arabic">الآيات: {log.versesFrom} - {log.versesTo}</span>
                                 <div className="flex gap-0.5">
                                   {Array.from({length: 5}).map((_, i) => (
                                     <Star key={i} size={14} className={i < log.rating ? "text-yellow-400 fill-yellow-400" : "text-slate-200"} />
                                   ))}
                                 </div>
                              </div>
                              {log.notes && (
                                <div className="mt-2 text-xs bg-slate-50 p-2 rounded text-slate-500 font-arabic">
                                  ملاحظة المعلم: {log.notes}
                                </div>
                              )}
                           </div>
                         ))
                       )}
                    </div>
                  </div>
                </div>
              )}

              {/* POINTS TAB */}
              {activeTab === 'POINTS' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
                   {/* Summary Card */}
                   <div className="bg-gradient-to-br from-yellow-500 to-amber-600 p-6 rounded-2xl shadow-lg text-white flex justify-between items-center">
                      <div>
                         <p className="font-arabic opacity-90 mb-1">الرصيد الحالي</p>
                         <h3 className="text-4xl font-bold font-arabic">{activeChild.points || 0} نقطة</h3>
                      </div>
                      <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                         <Trophy size={32} />
                      </div>
                   </div>

                   {/* Points History */}
                   <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                      <div className="p-4 border-b border-slate-100 flex items-center gap-2">
                         <History className="text-slate-400" />
                         <h3 className="font-bold text-slate-800 font-arabic">سجل النقاط</h3>
                      </div>
                      <div className="divide-y divide-slate-100">
                         {childPointsLogs.length === 0 ? (
                           <div className="p-8 text-center text-slate-400 font-arabic">لا توجد حركات مسجلة</div>
                         ) : (
                           childPointsLogs.map(log => (
                             <div key={log.id} className="p-4 flex items-center justify-between hover:bg-slate-50">
                                <div>
                                   <p className="font-bold text-slate-800 font-arabic">{log.reason}</p>
                                   <p className="text-xs text-slate-500 mt-1">{log.date}</p>
                                </div>
                                <div className={`font-bold text-lg ${log.type === 'ADD' ? 'text-emerald-600' : 'text-red-600'}`}>
                                   {log.type === 'ADD' ? '+' : '-'}{log.amount}
                                </div>
                             </div>
                           ))
                         )}
                      </div>
                   </div>
                </div>
              )}

              {/* HOMEWORK TAB */}
              {activeTab === 'HOMEWORK' && (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
                   {childAssignments.length === 0 ? (
                     <div className="bg-white p-12 rounded-2xl shadow-sm border border-slate-100 text-center">
                        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                           <ClipboardList className="text-slate-400" size={32} />
                        </div>
                        <h3 className="font-bold text-slate-800 font-arabic text-lg">لا توجد واجبات حالياً</h3>
                        <p className="text-slate-500 font-arabic mt-2">ممتاز! الطالب أنجز جميع المهام المطلوبة.</p>
                     </div>
                   ) : (
                     childAssignments.map(assign => (
                       <div key={assign.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 relative overflow-hidden group">
                          {assign.isCompletedByParent && (
                            <div className="absolute top-4 left-4 text-emerald-500">
                               <CheckCircle2 size={32} />
                            </div>
                          )}
                          <div className={assign.isCompletedByParent ? 'opacity-50' : ''}>
                             <h4 className="font-bold text-lg text-slate-800 font-arabic mb-2">{assign.title}</h4>
                             <p className="text-slate-600 font-arabic mb-4">{assign.description}</p>
                             <div className="flex justify-between items-center text-sm text-slate-500 mb-4">
                                <span className="flex items-center gap-1 font-arabic"><Calendar size={14} /> التسليم: {assign.dueDate}</span>
                             </div>
                             <button 
                               onClick={() => toggleAssignmentCompletion(assign.id)}
                               className={`w-full py-2 rounded-xl font-bold font-arabic transition-all border-2 flex items-center justify-center gap-2 ${
                                 assign.isCompletedByParent 
                                   ? 'border-emerald-500 text-emerald-600 bg-emerald-50' 
                                   : 'bg-slate-900 text-white border-slate-900 hover:bg-slate-800'
                               }`}
                             >
                               {assign.isCompletedByParent ? 'تمت المراجعة في المنزل' : 'تأكيد المراجعة'}
                             </button>
                          </div>
                       </div>
                     ))
                   )}
                </div>
              )}

              {/* ACHIEVEMENTS TAB */}
              {activeTab === 'ACHIEVEMENTS' && (
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 animate-in fade-in slide-in-from-bottom-4 duration-300">
                   <div className="text-center mb-8">
                      <h3 className="font-bold text-2xl text-slate-800 font-arabic">لوحة الشرف والإنجاز</h3>
                      <p className="text-slate-500 font-arabic mt-1">الأوسمة التي حصل عليها الطالب</p>
                   </div>
                   
                   <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                      {achievements.map(ach => (
                        <div key={ach.id} className="flex flex-col items-center text-center p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:scale-105 transition-transform duration-200">
                           <div className="text-5xl mb-3 drop-shadow-md">{ach.icon}</div>
                           <h4 className="font-bold text-slate-800 font-arabic mb-1">{ach.title}</h4>
                           <p className="text-xs text-slate-500 font-arabic">{ach.desc}</p>
                        </div>
                      ))}
                      {/* Placeholder for locked achievements */}
                      <div className="flex flex-col items-center text-center p-4 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200 opacity-50">
                         <div className="text-5xl mb-3 grayscale blur-sm">🏆</div>
                         <h4 className="font-bold text-slate-400 font-arabic mb-1">ختم القرآن</h4>
                         <p className="text-xs text-slate-400 font-arabic">لم يتم الإنجاز بعد</p>
                      </div>
                   </div>
                </div>
              )}

            </>
          ) : (
             <div className="h-full flex flex-col items-center justify-center text-slate-400 min-h-[300px] bg-white rounded-2xl border border-slate-100 border-dashed">
                <Baby size={48} className="mb-4 opacity-50" />
                <p className="font-arabic">اختر أحد الأبناء لعرض التفاصيل</p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};