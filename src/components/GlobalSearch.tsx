import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, GraduationCap, Users, BookOpen, DollarSign, FileText, Building2, Loader2 } from 'lucide-react';
import { useAuth } from '../lib/auth';
import { supabase } from '../lib/supabase';

interface SearchResult {
  id: string;
  type: 'student' | 'teacher' | 'class' | 'subject' | 'announcement' | 'invoice';
  title: string;
  subtitle: string;
  path: string;
  icon: React.ReactNode;
}

const typeIcons: Record<string, React.ReactNode> = {
  student: <GraduationCap size={16} className="text-primary-500" />,
  teacher: <Users size={16} className="text-secondary-500" />,
  class: <BookOpen size={16} className="text-accent-500" />,
  subject: <FileText size={16} className="text-success-500" />,
  invoice: <DollarSign size={16} className="text-warning-500" />,
  announcement: <Building2 size={16} className="text-gray-500" />,
};

const rolePathMap: Record<string, Record<string, string>> = {
  super_admin: { student: '/super-admin', teacher: '/super-admin', class: '/super-admin/schools', announcement: '/super-admin' },
  school_admin: { student: '/school-admin/students', teacher: '/school-admin/teachers', class: '/school-admin/classes', subject: '/school-admin/subjects', invoice: '/school-admin/fees', announcement: '/school-admin/announcements' },
  teacher: { student: '/teacher/classes', class: '/teacher/classes', announcement: '/teacher/announcements' },
  student: { announcement: '/student/announcements' },
  parent: { announcement: '/parent/announcements' },
  accountant: { invoice: '/accountant/invoices', student: '/accountant/collections' },
};

export default function GlobalSearch() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const getPath = (type: string) => {
    const role = user?.role || 'student';
    return rolePathMap[role]?.[type] || '/';
  };

  const search = useCallback(async (q: string) => {
    if (!q.trim() || !user?.school_id) {
      setResults([]);
      return;
    }
    setLoading(true);
    try {
      const schoolId = user.school_id;
      const searchTerm = `%${q}%`;
      const found: SearchResult[] = [];

      if (['school_admin', 'teacher', 'accountant', 'super_admin'].includes(user.role)) {
        const { data: students } = await supabase
          .from('students')
          .select('id, first_name, last_name, admission_number, class_id')
          .eq('school_id', schoolId)
          .or(`first_name.ilike.${searchTerm},last_name.ilike.${searchTerm},admission_number.ilike.${searchTerm}`)
          .limit(4);
        (students || []).forEach(s => found.push({
          id: s.id, type: 'student',
          title: `${s.first_name} ${s.last_name}`,
          subtitle: `Student · ${s.admission_number}`,
          path: getPath('student'),
          icon: typeIcons.student,
        }));

        const { data: teachers } = await supabase
          .from('teachers')
          .select('id, first_name, last_name, employee_id')
          .eq('school_id', schoolId)
          .or(`first_name.ilike.${searchTerm},last_name.ilike.${searchTerm},employee_id.ilike.${searchTerm}`)
          .limit(3);
        (teachers || []).forEach(t => found.push({
          id: t.id, type: 'teacher',
          title: `${t.first_name} ${t.last_name}`,
          subtitle: `Teacher · ${t.employee_id}`,
          path: getPath('teacher'),
          icon: typeIcons.teacher,
        }));
      }

      const { data: announcements } = await supabase
        .from('announcements')
        .select('id, title, announcement_type')
        .eq('school_id', schoolId)
        .ilike('title', searchTerm)
        .limit(3);
      (announcements || []).forEach(a => found.push({
        id: a.id, type: 'announcement',
        title: a.title,
        subtitle: `Announcement · ${a.announcement_type}`,
        path: getPath('announcement'),
        icon: typeIcons.announcement,
      }));

      setResults(found);
    } catch (err) {
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (query.length >= 2) search(query);
      else setResults([]);
    }, 300);
    return () => clearTimeout(timer);
  }, [query, search]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
        setQuery('');
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleSelect = (result: SearchResult) => {
    navigate(result.path);
    setIsOpen(false);
    setQuery('');
    setResults([]);
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-md">
      <div className="relative">
        {loading ? (
          <Loader2 className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 animate-spin" size={18} />
        ) : (
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        )}
        <input
          ref={inputRef}
          type="text"
          placeholder="Search students, teachers, classes… (Ctrl+K)"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setIsOpen(true); }}
          onFocus={() => setIsOpen(true)}
          className="w-full pl-10 pr-8 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm transition-all"
        />
        {query && (
          <button
            onClick={() => { setQuery(''); setResults([]); setIsOpen(false); }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {isOpen && (query.length >= 2) && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-gray-200 z-50 overflow-hidden max-h-80 overflow-y-auto">
          {results.length === 0 && !loading && (
            <div className="px-4 py-6 text-center text-sm text-gray-500">
              No results for "<strong>{query}</strong>"
            </div>
          )}
          {results.length > 0 && (
            <div>
              <div className="px-3 py-2 bg-gray-50 border-b border-gray-100">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{results.length} results</p>
              </div>
              {results.map((result) => (
                <button
                  key={result.id}
                  onClick={() => handleSelect(result)}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-primary-50 transition-colors text-left"
                >
                  <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                    {result.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">{result.title}</p>
                    <p className="text-xs text-gray-500 truncate">{result.subtitle}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
