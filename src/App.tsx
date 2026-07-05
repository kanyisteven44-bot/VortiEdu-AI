import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './lib/auth';
import { ProtectedRoute, PublicRoute } from './lib/hooks';
import Layout from './components/Layout';
import AIChatbot from './components/AIChatbot';

// Auth Pages
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import WelcomePage from './pages/WelcomePage';

// Dashboard Pages
import SuperAdminDashboard from './pages/super-admin/SuperAdminDashboard';
import SchoolAdminDashboard from './pages/school-admin/SchoolAdminDashboard';
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import StudentDashboard from './pages/student/StudentDashboard';
import ParentDashboard from './pages/parent/ParentDashboard';
import AccountantDashboard from './pages/accountant/AccountantDashboard';

// Shared Pages
import CalendarPage from './pages/shared/CalendarPage';
import MessagesPage from './pages/shared/MessagesPage';
import ReportsPage from './pages/shared/ReportsPage';
import DocumentsPage from './pages/shared/DocumentsPage';
import SettingsPage from './pages/shared/SettingsPage';
import MigrationCenterPage from './pages/shared/MigrationCenterPage';
import ELearningPage from './pages/shared/ELearningPage';
import AttachmentCenterPage from './pages/shared/AttachmentCenterPage';
import JobsCenterPage from './pages/shared/JobsCenterPage';

// Error Pages
function UnauthorizedPage() {
  const { user, signOut } = useAuth();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center max-w-md p-8">
        <div className="w-20 h-20 bg-error-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-10 h-10 text-error-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Access Denied</h1>
        <p className="text-gray-600 mb-6">You don't have permission to access this page.</p>
        <p className="text-sm text-gray-500 mb-4">You are logged in as: <span className="font-medium capitalize">{user?.role?.replace('_', ' ')}</span></p>
        <div className="flex gap-3 justify-center">
          <button
            onClick={signOut}
            className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Sign Out
          </button>
          <NavigateButton />
        </div>
      </div>
    </div>
  );
}

function NavigateButton() {
  const { user } = useAuth();

  const dashboardRoutes: Record<string, string> = {
    super_admin: '/super-admin',
    school_admin: '/school-admin',
    teacher: '/teacher',
    student: '/student',
    parent: '/parent',
    accountant: '/accountant',
  };

  const path = user ? dashboardRoutes[user.role] || '/' : '/login';

  return (
    <a
      href={path}
      className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
    >
      Go to Dashboard
    </a>
  );
}

function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center max-w-md p-8">
        <div className="text-6xl font-bold text-primary-600 mb-4">404</div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Page Not Found</h1>
        <p className="text-gray-600 mb-6">The page you're looking for doesn't exist.</p>
        <div className="flex items-center justify-center gap-2">
          <img src="/VortiEdu_logo.png" alt="VortiEdu AI" className="w-8 h-8 object-contain" />
          <a href="/" className="text-primary-600 hover:text-primary-700 font-medium">Back to Home</a>
        </div>
      </div>
    </div>
  );
}

function LoadingScreen() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-accent-50">
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <img src="/VortiEdu_logo.png" alt="VortiEdu AI" className="w-12 h-12 animate-pulse object-contain" />
        </div>
        <h1 className="text-xl font-bold text-gray-800 mb-2">VortiEdu AI</h1>
        <div className="flex items-center justify-center gap-1">
          <div className="w-2 h-2 rounded-full bg-primary-600 animate-bounce"></div>
          <div className="w-2 h-2 rounded-full bg-primary-600 animate-bounce" style={{ animationDelay: '0.1s' }}></div>
          <div className="w-2 h-2 rounded-full bg-primary-600 animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        </div>
        <p className="text-gray-500 text-sm mt-2">Loading...</p>
      </div>
    </div>
  );
}

function AppRoutes() {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
      <Route path="/register" element={<PublicRoute><RegisterPage /></PublicRoute>} />
      <Route path="/forgot-password" element={<PublicRoute><ForgotPasswordPage /></PublicRoute>} />

      {/* Welcome Page */}
      <Route
        path="/welcome"
        element={
          <ProtectedRoute>
            <WelcomePage />
          </ProtectedRoute>
        }
      />

      {/* Protected Routes - Super Admin */}
      <Route
        path="/super-admin"
        element={
          <ProtectedRoute allowedRoles={['super_admin']}>
            <Layout>
              <SuperAdminDashboard />
              <AIChatbot />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/super-admin/calendar"
        element={
          <ProtectedRoute allowedRoles={['super_admin']}>
            <Layout><CalendarPage /><AIChatbot /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/super-admin/messages"
        element={
          <ProtectedRoute allowedRoles={['super_admin']}>
            <Layout><MessagesPage /><AIChatbot /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/super-admin/reports"
        element={
          <ProtectedRoute allowedRoles={['super_admin']}>
            <Layout><ReportsPage /><AIChatbot /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/super-admin/documents"
        element={
          <ProtectedRoute allowedRoles={['super_admin']}>
            <Layout><DocumentsPage /><AIChatbot /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/super-admin/settings"
        element={
          <ProtectedRoute allowedRoles={['super_admin']}>
            <Layout><SettingsPage /><AIChatbot /></Layout>
          </ProtectedRoute>
        }
      />

      {/* Protected Routes - School Admin */}
      <Route
        path="/school-admin"
        element={
          <ProtectedRoute allowedRoles={['school_admin']}>
            <Layout>
              <SchoolAdminDashboard />
              <AIChatbot />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/school-admin/calendar"
        element={
          <ProtectedRoute allowedRoles={['school_admin']}>
            <Layout><CalendarPage /><AIChatbot /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/school-admin/messages"
        element={
          <ProtectedRoute allowedRoles={['school_admin']}>
            <Layout><MessagesPage /><AIChatbot /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/school-admin/reports"
        element={
          <ProtectedRoute allowedRoles={['school_admin']}>
            <Layout><ReportsPage /><AIChatbot /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/school-admin/documents"
        element={
          <ProtectedRoute allowedRoles={['school_admin']}>
            <Layout><DocumentsPage /><AIChatbot /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/school-admin/settings"
        element={
          <ProtectedRoute allowedRoles={['school_admin']}>
            <Layout><SettingsPage /><AIChatbot /></Layout>
          </ProtectedRoute>
        }
      />

      {/* Protected Routes - Teacher */}
      <Route
        path="/teacher"
        element={
          <ProtectedRoute allowedRoles={['teacher']}>
            <Layout>
              <TeacherDashboard />
              <AIChatbot />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/calendar"
        element={
          <ProtectedRoute allowedRoles={['teacher']}>
            <Layout><CalendarPage /><AIChatbot /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/messages"
        element={
          <ProtectedRoute allowedRoles={['teacher']}>
            <Layout><MessagesPage /><AIChatbot /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/reports"
        element={
          <ProtectedRoute allowedRoles={['teacher']}>
            <Layout><ReportsPage /><AIChatbot /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/documents"
        element={
          <ProtectedRoute allowedRoles={['teacher']}>
            <Layout><DocumentsPage /><AIChatbot /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/settings"
        element={
          <ProtectedRoute allowedRoles={['teacher']}>
            <Layout><SettingsPage /><AIChatbot /></Layout>
          </ProtectedRoute>
        }
      />

      {/* Protected Routes - Student */}
      <Route
        path="/student"
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <Layout>
              <StudentDashboard />
              <AIChatbot />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/calendar"
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <Layout><CalendarPage /><AIChatbot /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/messages"
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <Layout><MessagesPage /><AIChatbot /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/reports"
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <Layout><ReportsPage /><AIChatbot /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/documents"
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <Layout><DocumentsPage /><AIChatbot /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/settings"
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <Layout><SettingsPage /><AIChatbot /></Layout>
          </ProtectedRoute>
        }
      />

      {/* Protected Routes - Parent */}
      <Route
        path="/parent"
        element={
          <ProtectedRoute allowedRoles={['parent']}>
            <Layout>
              <ParentDashboard />
              <AIChatbot />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/parent/calendar"
        element={
          <ProtectedRoute allowedRoles={['parent']}>
            <Layout><CalendarPage /><AIChatbot /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/parent/messages"
        element={
          <ProtectedRoute allowedRoles={['parent']}>
            <Layout><MessagesPage /><AIChatbot /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/parent/reports"
        element={
          <ProtectedRoute allowedRoles={['parent']}>
            <Layout><ReportsPage /><AIChatbot /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/parent/documents"
        element={
          <ProtectedRoute allowedRoles={['parent']}>
            <Layout><DocumentsPage /><AIChatbot /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/parent/settings"
        element={
          <ProtectedRoute allowedRoles={['parent']}>
            <Layout><SettingsPage /><AIChatbot /></Layout>
          </ProtectedRoute>
        }
      />

      {/* Protected Routes - Accountant */}
      <Route
        path="/accountant"
        element={
          <ProtectedRoute allowedRoles={['accountant']}>
            <Layout>
              <AccountantDashboard />
              <AIChatbot />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/accountant/calendar"
        element={
          <ProtectedRoute allowedRoles={['accountant']}>
            <Layout><CalendarPage /><AIChatbot /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/accountant/messages"
        element={
          <ProtectedRoute allowedRoles={['accountant']}>
            <Layout><MessagesPage /><AIChatbot /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/accountant/reports"
        element={
          <ProtectedRoute allowedRoles={['accountant']}>
            <Layout><ReportsPage /><AIChatbot /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/accountant/documents"
        element={
          <ProtectedRoute allowedRoles={['accountant']}>
            <Layout><DocumentsPage /><AIChatbot /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/accountant/settings"
        element={
          <ProtectedRoute allowedRoles={['accountant']}>
            <Layout><SettingsPage /><AIChatbot /></Layout>
          </ProtectedRoute>
        }
      />

      {/* Shared Routes - Migration Center */}
      <Route
        path="/school-admin/migration"
        element={
          <ProtectedRoute allowedRoles={['school_admin', 'super_admin']}>
            <Layout><MigrationCenterPage /><AIChatbot /></Layout>
          </ProtectedRoute>
        }
      />

      {/* Shared Routes - E-Learning */}
      <Route
        path="/student/elearning"
        element={
          <ProtectedRoute allowedRoles={['student', 'teacher', 'school_admin']}>
            <Layout><ELearningPage /><AIChatbot /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/elearning"
        element={
          <ProtectedRoute allowedRoles={['teacher', 'school_admin']}>
            <Layout><ELearningPage /><AIChatbot /></Layout>
          </ProtectedRoute>
        }
      />

      {/* Attachment Center */}
      <Route
        path="/attachment"
        element={
          <ProtectedRoute allowedRoles={['attachment_student', 'student', 'school_admin']}>
            <Layout><AttachmentCenterPage /><AIChatbot /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/school-admin/attachments"
        element={
          <ProtectedRoute allowedRoles={['school_admin', 'super_admin']}>
            <Layout><AttachmentCenterPage /><AIChatbot /></Layout>
          </ProtectedRoute>
        }
      />

      {/* Jobs Center */}
      <Route
        path="/jobs"
        element={
          <ProtectedRoute allowedRoles={['job_applicant', 'teacher']}>
            <Layout><JobsCenterPage /><AIChatbot /></Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/school-admin/jobs"
        element={
          <ProtectedRoute allowedRoles={['school_admin', 'super_admin']}>
            <Layout><JobsCenterPage /><AIChatbot /></Layout>
          </ProtectedRoute>
        }
      />

      {/* Error Routes */}
      <Route path="/unauthorized" element={<UnauthorizedPage />} />
      <Route path="*" element={<NotFoundPage />} />

      {/* Default Redirect */}
      <Route path="/" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
