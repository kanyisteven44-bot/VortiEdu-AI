import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bell, Settings, User, ChevronDown, LogOut, HelpCircle, Plus, Check, Clock } from 'lucide-react';
import { useAuth } from '../lib/auth';
import GlobalSearch from './GlobalSearch';

interface HeaderProps {
  title?: string;
  subtitle?: string;
}

const roleRoutePrefix: Record<string, string> = {
  super_admin: '/super-admin',
  school_admin: '/school-admin',
  teacher: '/teacher',
  student: '/student',
  parent: '/parent',
  accountant: '/accountant',
  attachment_student: '/attachment',
  job_applicant: '/jobs',
};

export default function Header({ title, subtitle }: HeaderProps) {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'New student registered', message: 'John Kamau has been enrolled', time: '5m ago', read: false },
    { id: 2, title: 'Fee payment received', message: 'KSh 50,000 received via M-Pesa', time: '1h ago', read: false },
    { id: 3, title: 'Attendance alert', message: '15 students absent today in Grade 5A', time: '2h ago', read: true },
    { id: 4, title: 'Exam results released', message: 'Mid-term results are now available', time: '1d ago', read: true },
  ]);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const prefix = roleRoutePrefix[user?.role || ''] || '';

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-20 shadow-sm">
      <div className="flex items-center justify-between px-4 lg:px-6 py-3">
        {/* Left: Title */}
        <div className="ml-12 lg:ml-0 flex-shrink-0">
          {title && (
            <div>
              <h1 className="text-lg font-bold text-gray-800 leading-tight">{title}</h1>
              {subtitle && <p className="text-xs text-gray-500 hidden sm:block">{subtitle}</p>}
            </div>
          )}
        </div>

        {/* Center: Search */}
        <div className="hidden md:flex flex-1 max-w-lg mx-6">
          <GlobalSearch />
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-1 lg:gap-2 flex-shrink-0">
          {/* Help */}
          <a
            href="mailto:vortiedu@gmail.com"
            className="hidden lg:flex p-2 text-gray-500 hover:bg-gray-100 rounded-xl transition-colors"
            title="Get Help"
          >
            <HelpCircle size={20} />
          </a>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => { setShowNotifications(!showNotifications); setShowProfile(false); }}
              className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-xl transition-colors"
            >
              <Bell size={20} />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-error-500 rounded-full ring-2 ring-white" />
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden z-50">
                <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                  <h3 className="font-semibold text-gray-800">Notifications</h3>
                  <div className="flex items-center gap-3">
                    {unreadCount > 0 && (
                      <span className="bg-error-100 text-error-600 text-xs font-medium px-2 py-0.5 rounded-full">
                        {unreadCount} new
                      </span>
                    )}
                    <button onClick={markAllRead} className="text-xs text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1">
                      <Check size={12} /> All read
                    </button>
                  </div>
                </div>
                <div className="max-h-72 overflow-y-auto divide-y divide-gray-50">
                  {notifications.map((n) => (
                    <button
                      key={n.id}
                      onClick={() => setNotifications(prev => prev.map(x => x.id === n.id ? { ...x, read: true } : x))}
                      className={`w-full px-4 py-3 hover:bg-gray-50 text-left transition-colors ${!n.read ? 'bg-primary-50/40' : ''}`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${!n.read ? 'bg-primary-500' : 'bg-gray-300'}`} />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-800 truncate">{n.title}</p>
                          <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">{n.message}</p>
                          <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                            <Clock size={10} /> {n.time}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
                <div className="px-4 py-2.5 border-t border-gray-100 bg-gray-50">
                  <Link
                    to={`${prefix}/notifications`}
                    onClick={() => setShowNotifications(false)}
                    className="text-sm text-primary-600 font-medium hover:text-primary-700 flex items-center justify-center"
                  >
                    View all notifications
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Profile */}
          <div className="relative">
            <button
              onClick={() => { setShowProfile(!showProfile); setShowNotifications(false); }}
              className="flex items-center gap-2 pl-2 pr-3 py-1.5 hover:bg-gray-100 rounded-xl transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
                {user?.first_name?.[0]}{user?.last_name?.[0]}
              </div>
              <div className="hidden lg:block text-left">
                <p className="text-sm font-semibold text-gray-800 leading-tight">
                  {user?.first_name} {user?.last_name}
                </p>
                <p className="text-xs text-gray-500 capitalize leading-tight">
                  {user?.role?.replace('_', ' ')}
                </p>
              </div>
              <ChevronDown className="hidden lg:block text-gray-400 flex-shrink-0" size={15} />
            </button>

            {showProfile && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden z-50">
                <div className="px-4 py-3 bg-gradient-to-br from-primary-50 to-accent-50 border-b border-gray-100">
                  <p className="text-sm font-semibold text-gray-800">{user?.first_name} {user?.last_name}</p>
                  <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                  <span className="inline-block mt-1 text-xs bg-primary-100 text-primary-700 px-2 py-0.5 rounded-full font-medium capitalize">
                    {user?.role?.replace('_', ' ')}
                  </span>
                </div>
                <div className="py-1">
                  <Link
                    to={`${prefix}/profile`}
                    onClick={() => setShowProfile(false)}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <User size={16} className="text-gray-400" /> My Profile
                  </Link>
                  <Link
                    to={`${prefix}/settings`}
                    onClick={() => setShowProfile(false)}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <Settings size={16} className="text-gray-400" /> Settings
                  </Link>
                </div>
                <div className="border-t border-gray-100 py-1">
                  <button
                    onClick={signOut}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-error-600 hover:bg-error-50 w-full transition-colors"
                  >
                    <LogOut size={16} /> Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Search */}
      <div className="md:hidden px-4 pb-3">
        <GlobalSearch />
      </div>
    </header>
  );
}
