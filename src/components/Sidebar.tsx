import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  GraduationCap,
  Home,
  Users,
  BookOpen,
  Calendar,
  DollarSign,
  FileText,
  BarChart3,
  Settings,
  Bell,
  MessageSquare,
  Building2,
  UserCog,
  ClipboardList,
  Clock,
  CreditCard,
  TrendingUp,
  Brain,
  Menu,
  X,
  ChevronDown,
  LogOut,
  User,
} from 'lucide-react';
import { useAuth } from '../lib/auth';

interface NavItem {
  name: string;
  path: string;
  icon: React.ReactNode;
  badge?: number;
  children?: NavItem[];
}

export default function Sidebar() {
  const { user, signOut } = useAuth();
  const location = useLocation();
  const [isExpanded, setIsExpanded] = useState(false);
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const getNavItems = (): NavItem[] => {
    switch (user?.role) {
      case 'super_admin':
        return [
          { name: 'Dashboard', path: '/super-admin', icon: <Home size={20} /> },
          { name: 'Schools', path: '/super-admin/schools', icon: <Building2 size={20} /> },
          { name: 'Users', path: '/super-admin/users', icon: <Users size={20} /> },
          { name: 'Subscriptions', path: '/super-admin/subscriptions', icon: <CreditCard size={20} /> },
          { name: 'Analytics', path: '/super-admin/analytics', icon: <BarChart3 size={20} /> },
          { name: 'Reports', path: '/super-admin/reports', icon: <TrendingUp size={20} /> },
          { name: 'Calendar', path: '/super-admin/calendar', icon: <Calendar size={20} /> },
          { name: 'Messages', path: '/super-admin/messages', icon: <MessageSquare size={20} /> },
          { name: 'Documents', path: '/super-admin/documents', icon: <FileText size={20} /> },
          { name: 'AI Insights', path: '/super-admin/ai', icon: <Brain size={20} /> },
          { name: 'Settings', path: '/super-admin/settings', icon: <Settings size={20} /> },
        ];
      case 'school_admin':
        return [
          { name: 'Dashboard', path: '/school-admin', icon: <Home size={20} /> },
          {
            name: 'Students',
            path: '/school-admin/students',
            icon: <GraduationCap size={20} />,
          },
          { name: 'Teachers', path: '/school-admin/teachers', icon: <UserCog size={20} /> },
          { name: 'Classes', path: '/school-admin/classes', icon: <BookOpen size={20} /> },
          { name: 'Subjects', path: '/school-admin/subjects', icon: <FileText size={20} /> },
          { name: 'Attendance', path: '/school-admin/attendance', icon: <ClipboardList size={20} /> },
          { name: 'Examinations', path: '/school-admin/examinations', icon: <FileText size={20} /> },
          { name: 'Results', path: '/school-admin/results', icon: <BarChart3 size={20} /> },
          { name: 'Fees', path: '/school-admin/fees', icon: <DollarSign size={20} /> },
          { name: 'Timetable', path: '/school-admin/timetable', icon: <Clock size={20} /> },
          { name: 'Announcements', path: '/school-admin/announcements', icon: <Bell size={20} /> },
          { name: 'Calendar', path: '/school-admin/calendar', icon: <Calendar size={20} /> },
          { name: 'Messages', path: '/school-admin/messages', icon: <MessageSquare size={20} /> },
          { name: 'Reports', path: '/school-admin/reports', icon: <TrendingUp size={20} /> },
          { name: 'Documents', path: '/school-admin/documents', icon: <FileText size={20} /> },
          { name: 'AI Tools', path: '/school-admin/ai', icon: <Brain size={20} /> },
          { name: 'Settings', path: '/school-admin/settings', icon: <Settings size={20} /> },
        ];
      case 'teacher':
        return [
          { name: 'Dashboard', path: '/teacher', icon: <Home size={20} /> },
          { name: 'My Classes', path: '/teacher/classes', icon: <BookOpen size={20} /> },
          { name: 'Attendance', path: '/teacher/attendance', icon: <ClipboardList size={20} /> },
          { name: 'Assignments', path: '/teacher/assignments', icon: <FileText size={20} /> },
          { name: 'Marks Entry', path: '/teacher/marks', icon: <BarChart3 size={20} /> },
          { name: 'Timetable', path: '/teacher/timetable', icon: <Clock size={20} /> },
          { name: 'Announcements', path: '/teacher/announcements', icon: <Bell size={20} /> },
          { name: 'Calendar', path: '/teacher/calendar', icon: <Calendar size={20} /> },
          { name: 'Messages', path: '/teacher/messages', icon: <MessageSquare size={20} /> },
          { name: 'Reports', path: '/teacher/reports', icon: <TrendingUp size={20} /> },
          { name: 'Documents', path: '/teacher/documents', icon: <FileText size={20} /> },
          { name: 'Settings', path: '/teacher/settings', icon: <Settings size={20} /> },
        ];
      case 'student':
        return [
          { name: 'Dashboard', path: '/student', icon: <Home size={20} /> },
          { name: 'Attendance', path: '/student/attendance', icon: <ClipboardList size={20} /> },
          { name: 'Results', path: '/student/results', icon: <BarChart3 size={20} /> },
          { name: 'Timetable', path: '/student/timetable', icon: <Clock size={20} /> },
          { name: 'Assignments', path: '/student/assignments', icon: <FileText size={20} /> },
          { name: 'Announcements', path: '/student/announcements', icon: <Bell size={20} /> },
          { name: 'Calendar', path: '/student/calendar', icon: <Calendar size={20} /> },
          { name: 'Messages', path: '/student/messages', icon: <MessageSquare size={20} /> },
          { name: 'Documents', path: '/student/documents', icon: <FileText size={20} /> },
          { name: 'Settings', path: '/student/settings', icon: <Settings size={20} /> },
        ];
      case 'parent':
        return [
          { name: 'Dashboard', path: '/parent', icon: <Home size={20} /> },
          { name: 'Child Progress', path: '/parent/progress', icon: <TrendingUp size={20} /> },
          { name: 'Attendance', path: '/parent/attendance', icon: <ClipboardList size={20} /> },
          { name: 'Results', path: '/parent/results', icon: <BarChart3 size={20} /> },
          { name: 'Fees', path: '/parent/fees', icon: <DollarSign size={20} /> },
          { name: 'Timetable', path: '/parent/timetable', icon: <Clock size={20} /> },
          { name: 'Announcements', path: '/parent/announcements', icon: <Bell size={20} /> },
          { name: 'Calendar', path: '/parent/calendar', icon: <Calendar size={20} /> },
          { name: 'Messages', path: '/parent/messages', icon: <MessageSquare size={20} /> },
          { name: 'Documents', path: '/parent/documents', icon: <FileText size={20} /> },
          { name: 'Settings', path: '/parent/settings', icon: <Settings size={20} /> },
        ];
      case 'accountant':
        return [
          { name: 'Dashboard', path: '/accountant', icon: <Home size={20} /> },
          { name: 'Fee Collection', path: '/accountant/collections', icon: <DollarSign size={20} /> },
          { name: 'Invoices', path: '/accountant/invoices', icon: <FileText size={20} /> },
          { name: 'Payments', path: '/accountant/payments', icon: <CreditCard size={20} /> },
          { name: 'Calendar', path: '/accountant/calendar', icon: <Calendar size={20} /> },
          { name: 'Messages', path: '/accountant/messages', icon: <MessageSquare size={20} /> },
          { name: 'Reports', path: '/accountant/reports', icon: <BarChart3 size={20} /> },
          { name: 'Documents', path: '/accountant/documents', icon: <FileText size={20} /> },
          { name: 'Financial Analytics', path: '/accountant/analytics', icon: <TrendingUp size={20} /> },
          { name: 'Settings', path: '/accountant/settings', icon: <Settings size={20} /> },
        ];
      case 'attachment_student':
        return [
          { name: 'Dashboard', path: '/attachment', icon: <Home size={20} /> },
          { name: 'Browse Positions', path: '/attachment', icon: <GraduationCap size={20} /> },
          { name: 'My Applications', path: '/attachment?view=applications', icon: <FileText size={20} /> },
          { name: 'Calendar', path: '/attachment/calendar', icon: <Calendar size={20} /> },
          { name: 'Messages', path: '/attachment/messages', icon: <MessageSquare size={20} /> },
          { name: 'Documents', path: '/attachment/documents', icon: <FileText size={20} /> },
          { name: 'Settings', path: '/attachment/settings', icon: <Settings size={20} /> },
        ];
      case 'job_applicant':
        return [
          { name: 'Dashboard', path: '/jobs', icon: <Home size={20} /> },
          { name: 'Browse Jobs', path: '/jobs', icon: <Users size={20} /> },
          { name: 'My Applications', path: '/jobs?view=applications', icon: <FileText size={20} /> },
          { name: 'Calendar', path: '/jobs/calendar', icon: <Calendar size={20} /> },
          { name: 'Messages', path: '/jobs/messages', icon: <MessageSquare size={20} /> },
          { name: 'Documents', path: '/jobs/documents', icon: <FileText size={20} /> },
          { name: 'Settings', path: '/jobs/settings', icon: <Settings size={20} /> },
        ];
      default:
        return [{ name: 'Dashboard', path: '/', icon: <Home size={20} /> }];
    }
  };

  const navItems = getNavItems();

  const toggleExpand = (name: string) => {
    setExpandedItems((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const isActive = (path: string) => {
    if (path === '#school') return false;
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-md lg:hidden"
      >
        {isExpanded ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Overlay for mobile */}
      {isExpanded && (
        <div
          className="fixed inset-0 bg-black/20 z-30 lg:hidden"
          onClick={() => setIsExpanded(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-full bg-white shadow-lg z-40
          transition-transform duration-300 ease-in-out
          w-72 overflow-y-auto
          ${isExpanded ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 lg:static lg:z-0
        `}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-5 py-6 border-b border-gray-100">
          <img src="/VortiEdu_logo.png" alt="VortiEdu AI" className="w-10 h-10 object-contain" />
          <div>
            <h1 className="text-lg font-bold text-gray-800">VortiEdu AI</h1>
            <p className="text-xs text-gray-500">School Management System</p>
          </div>
        </div>

        {/* User info */}
        <div className="px-4 py-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-semibold">
              {user?.first_name?.[0]}
              {user?.last_name?.[0]}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-800 truncate">
                {user?.first_name} {user?.last_name}
              </p>
              <p className="text-xs text-gray-500 capitalize">
                {user?.role?.replace('_', ' ')}
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-1">
          {navItems.map((item) => (
            <div key={item.name}>
              {item.children ? (
                <>
                  <button
                    onClick={() => toggleExpand(item.name)}
                    className={`w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors ${
                      expandedItems.includes(item.name) ? 'bg-gray-50' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {item.icon}
                      <span className="text-sm font-medium">{item.name}</span>
                    </div>
                    <ChevronDown
                      size={16}
                      className={`transition-transform ${
                        expandedItems.includes(item.name) ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {expandedItems.includes(item.name) && (
                    <div className="ml-4 pl-4 border-l border-gray-200 mt-1 space-y-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.path}
                          to={child.path}
                          onClick={() => setIsExpanded(false)}
                          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-colors ${
                            isActive(child.path)
                              ? 'bg-primary-50 text-primary-600 font-medium'
                              : 'text-gray-600 hover:bg-gray-50'
                          }`}
                        >
                          {child.icon}
                          <span>{child.name}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  to={item.path}
                  onClick={() => setIsExpanded(false)}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors ${
                    isActive(item.path)
                      ? 'bg-primary-50 text-primary-600 font-medium'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {item.icon}
                  <span className="text-sm font-medium">{item.name}</span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="ml-auto bg-primary-600 text-white text-xs px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </Link>
              )}
            </div>
          ))}
        </nav>

        {/* Bottom section */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-100 bg-white">
          <button
            onClick={handleSignOut}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
          >
            <LogOut size={20} />
            <span className="text-sm font-medium">Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
