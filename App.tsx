import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { MobileNavBar } from './components/MobileNavBar';
import { Dashboard } from './components/Dashboard';
import { CirclesList } from './components/CirclesList';
import { StudentsList } from './components/StudentsList';
import { AttendanceTracker } from './components/AttendanceTracker';
import { SmartEditor } from './components/SmartEditor';
import { MemorizationLog } from './components/MemorizationLog';
import { ParentManager } from './components/ParentManager';
import { ParentPortal } from './components/ParentPortal';
import { UsersManager } from './components/UsersManager';
import { Settings } from './components/Settings';
import { PointsSystem } from './components/PointsSystem';
import { Login } from './components/Login';
import { AppProvider, useApp } from './context/AppContext';
import { Menu, LogOut } from 'lucide-react';
import { Role } from './types';

const MobileHeader: React.FC = () => {
  const { setSidebarOpen, user, logout, appLogo } = useApp();
  
  // Don't show header if no user or on login
  if (!user) return null;

  return (
    <div className="md:hidden bg-slate-900 text-white p-4 flex items-center justify-between shadow-md sticky top-0 z-10">
      <div className="flex items-center gap-2">
        {appLogo ? (
           <img src={appLogo} alt="Logo" className="w-8 h-8 rounded-lg object-cover bg-white" />
        ) : (
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center font-bold">
             ح
          </div>
        )}
        <span className="font-bold font-arabic">تطبيق حفظة كتاب الله</span>
      </div>
      <div className="flex items-center gap-2">
         {/* Only show Menu if not Parent (Parents have simple view) */}
         {user.role === Role.ADMIN || user.role === Role.TEACHER ? (
             <button onClick={() => setSidebarOpen(true)} className="p-2 hover:bg-slate-800 rounded-lg">
               <Menu size={24} />
             </button>
         ) : (
             <button onClick={logout} className="p-2 hover:bg-slate-800 rounded-lg text-red-400">
               <LogOut size={20} />
             </button>
         )}
      </div>
    </div>
  );
};

const ProtectedRoute: React.FC<{ children: React.ReactNode, allowedRoles?: Role[] }> = ({ children, allowedRoles }) => {
  const { user } = useApp();
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // If Parent tries to access Admin route -> Send to Portal
    if (user.role === Role.PARENT) return <Navigate to="/parent-portal" replace />;
    // If Admin tries to access Parent route -> Send to Dashboard
    if (user.role === Role.ADMIN) return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isSidebarOpen, setSidebarOpen, user } = useApp();

  // If no user, render children (Login page) directly without layout
  if (!user) return <>{children}</>;

  const isParent = user.role === Role.PARENT;

  return (
    <div className="flex min-h-screen bg-gray-50 flex-col md:flex-row">
      {/* Show Sidebar only for Admins/Teachers */}
      {!isParent && <Sidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} />}
      
      <div className={`flex-1 flex flex-col transition-all duration-300 w-full mb-16 md:mb-0 ${!isParent ? 'md:mr-64' : ''}`}>
        <MobileHeader />
        <main className="flex-1 p-4 md:p-8 overflow-y-auto min-h-[calc(100vh-80px)]">
          {children}
        </main>
      </div>

      {/* Show Mobile Nav only for Admins/Teachers */}
      {!isParent && <MobileNavBar />}
      
      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && !isParent && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 md:hidden backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

const AppRoutes = () => {
   return (
      <Routes>
        <Route path="/login" element={<Login />} />
        
        {/* Admin/Teacher Routes */}
        <Route path="/" element={
          <ProtectedRoute allowedRoles={[Role.ADMIN, Role.TEACHER]}>
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="/circles" element={
          <ProtectedRoute allowedRoles={[Role.ADMIN, Role.TEACHER]}>
            <CirclesList />
          </ProtectedRoute>
        } />
        <Route path="/students" element={
          <ProtectedRoute allowedRoles={[Role.ADMIN, Role.TEACHER]}>
            <StudentsList />
          </ProtectedRoute>
        } />
        <Route path="/memorization" element={
          <ProtectedRoute allowedRoles={[Role.ADMIN, Role.TEACHER]}>
            <MemorizationLog />
          </ProtectedRoute>
        } />
        <Route path="/attendance" element={
           <ProtectedRoute allowedRoles={[Role.ADMIN, Role.TEACHER]}>
             <AttendanceTracker />
           </ProtectedRoute>
        } />
        <Route path="/points" element={
           <ProtectedRoute allowedRoles={[Role.ADMIN, Role.TEACHER]}>
             <PointsSystem />
           </ProtectedRoute>
        } />

        {/* Admin Only Routes */}
        <Route path="/parents" element={
          <ProtectedRoute allowedRoles={[Role.ADMIN]}>
            <ParentManager />
          </ProtectedRoute>
        } />
        <Route path="/users" element={
          <ProtectedRoute allowedRoles={[Role.ADMIN]}>
            <UsersManager />
          </ProtectedRoute>
        } />
        <Route path="/smart-editor" element={
           <ProtectedRoute allowedRoles={[Role.ADMIN]}>
             <SmartEditor />
           </ProtectedRoute>
        } />
        <Route path="/settings" element={
           <ProtectedRoute allowedRoles={[Role.ADMIN]}>
             <Settings />
           </ProtectedRoute>
        } />

        {/* Parent Routes */}
        <Route path="/parent-portal" element={
          <ProtectedRoute allowedRoles={[Role.PARENT]}>
            <ParentPortal />
          </ProtectedRoute>
        } />
        
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
   );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <HashRouter>
        <Layout>
           <AppRoutes />
        </Layout>
      </HashRouter>
    </AppProvider>
  );
};

export default App;