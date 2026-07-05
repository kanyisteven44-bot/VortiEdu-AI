import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  GraduationCap,
  BookOpen,
  DollarSign,
  Calendar,
  TrendingUp,
  Bell,
  Clock,
  ClipboardCheck,
  FileText,
  AlertTriangle,
  CheckCircle,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import Layout from '../../components/Layout';
import { Card, StatCard, Badge, Button, Tabs } from '../../components/ui';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../lib/auth';
import type { Student, Teacher, Class } from '../../types';

const attendanceData = [
  { day: 'Mon', present: 892, absent: 28 },
  { day: 'Tue', present: 885, absent: 35 },
  { day: 'Wed', present: 898, absent: 22 },
  { day: 'Thu', present: 876, absent: 44 },
  { day: 'Fri', present: 890, absent: 30 },
];

const performanceData = [
  { subject: 'Mathematics', average: 72 },
  { subject: 'English', average: 78 },
  { subject: 'Science', average: 81 },
  { subject: 'Social Studies', average: 75 },
  { subject: 'Kiswahili', average: 70 },
  { subject: 'CRE', average: 82 },
];

const genderDistribution = [
  { name: 'Male', value: 420, color: '#2563EB' },
  { name: 'Female', value: 500, color: '#EC4899' },
];

export default function SchoolAdminDashboard() {
  const { user } = useAuth();
  const [students, setStudents] = useState<Student[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [classes, setClasses] = useState<Class[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (user?.school_id) {
      fetchData();
    }
  }, [user]);

  const fetchData = async () => {
    if (!user?.school_id) return;

    try {
      const [studentsRes, teachersRes, classesRes] = await Promise.all([
        supabase.from('students').select('*').eq('school_id', user.school_id).limit(5),
        supabase.from('teachers').select('*').eq('school_id', user.school_id).limit(5),
        supabase.from('classes').select('*').eq('school_id', user.school_id),
      ]);

      if (studentsRes.data) setStudents(studentsRes.data);
      if (teachersRes.data) setTeachers(teachersRes.data);
      if (classesRes.data) setClasses(classesRes.data);
    } catch (err) {
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  const upcomingEvents = [
    { id: 1, title: 'Mid-Term Exams', date: '2024-03-15', type: 'exam' },
    { id: 2, title: 'Parent-Teacher Meeting', date: '2024-03-20', type: 'meeting' },
    { id: 3, title: 'Sports Day', date: '2024-03-25', type: 'event' },
    { id: 4, title: 'End of Term', date: '2024-04-05', type: 'deadline' },
  ];

  const recentActivities = [
    { id: 1, action: 'New student enrolled', details: 'John Kamau - Grade 5A', time: '10 mins ago' },
    { id: 2, action: 'Fee payment received', details: 'KSh 25,000 from Mary Njeri', time: '1 hour ago' },
    { id: 3, action: 'Attendance marked', details: 'Grade 6B - 98% present', time: '2 hours ago' },
    { id: 4, action: 'Results published', details: 'Mathematics CAT - Grade 4', time: '3 hours ago' },
  ];

  const stats = [
    {
      title: 'Total Students',
      value: students.length > 0 ? students.length : 920,
      subtitle: 'Enrolled students',
      icon: <GraduationCap size={24} />,
      trend: { value: 5, isPositive: true },
      color: 'primary' as const,
    },
    {
      title: 'Total Teachers',
      value: teachers.length > 0 ? teachers.length : 45,
      subtitle: 'Teaching staff',
      icon: <Users size={24} />,
      trend: { value: 2, isPositive: true },
      color: 'secondary' as const,
    },
    {
      title: 'Total Classes',
      value: classes.length > 0 ? classes.length : 24,
      subtitle: 'Active classes',
      icon: <BookOpen size={24} />,
      color: 'accent' as const,
    },
    {
      title: 'Attendance Rate',
      value: '96.5%',
      subtitle: 'This week',
      icon: <ClipboardCheck size={24} />,
      trend: { value: 1.2, isPositive: true },
      color: 'success' as const,
    },
  ];

  return (
    <Layout title="School Admin Dashboard" subtitle="Manage your school operations">
      <div className="space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>

        {/* Tabs */}
        <Tabs
          tabs={[
            { id: 'overview', label: 'Overview' },
            { id: 'students', label: 'Students', count: 920 },
            { id: 'teachers', label: 'Teachers', count: 45 },
            { id: 'finance', label: 'Finance' },
          ]}
          activeTab={activeTab}
          onChange={setActiveTab}
        />

        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Attendance Chart */}
            <Card className="lg:col-span-2 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Weekly Attendance</h3>
                <select className="text-sm border border-gray-200 rounded-lg px-3 py-1.5">
                  <option>This Week</option>
                  <option>Last Week</option>
                  <option>This Month</option>
                </select>
              </div>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={attendanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="day" tick={{ fill: '#6B7280', fontSize: 12 }} />
                    <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#fff',
                        border: '1px solid #E5E7EB',
                        borderRadius: '8px',
                      }}
                    />
                    <Legend />
                    <Bar dataKey="present" name="Present" fill="#22C55E" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="absent" name="Absent" fill="#EF4444" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>

            {/* Upcoming Events */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Upcoming Events</h3>
                <Link to="/school-admin/calendar">
                  <Button variant="ghost" size="sm">View All</Button>
                </Link>
              </div>
              <div className="space-y-3">
                {upcomingEvents.map((event) => (
                  <div key={event.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className={`w-2 h-2 rounded-full mt-2 ${
                      event.type === 'exam' ? 'bg-warning-500' :
                      event.type === 'meeting' ? 'bg-primary-500' :
                      event.type === 'event' ? 'bg-success-500' : 'bg-error-500'
                    }`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">{event.title}</p>
                      <p className="text-xs text-gray-500">{event.date}</p>
                    </div>
                    <Badge
                      variant={event.type === 'exam' ? 'warning' : event.type === 'meeting' ? 'primary' : 'success'}
                      size="sm"
                    >
                      {event.type}
                    </Badge>
                  </div>
                ))}
              </div>
            </Card>

            {/* Performance by Subject */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Subject Performance</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={performanceData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis type="number" domain={[0, 100]} tick={{ fill: '#6B7280', fontSize: 12 }} />
                    <YAxis type="category" dataKey="subject" tick={{ fill: '#6B7280', fontSize: 12 }} width={80} />
                    <Tooltip />
                    <Bar dataKey="average" fill="#2563EB" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>

            {/* Student Gender Distribution */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Gender Distribution</h3>
              <div className="flex items-center justify-center h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={genderDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {genderDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </Card>

            {/* Recent Activities */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Activities</h3>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-primary-50 rounded-full flex items-center justify-center">
                      <CheckCircle size={16} className="text-primary-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-800">{activity.action}</p>
                      <p className="text-xs text-gray-500">{activity.details}</p>
                      <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'students' && (
          <div className="space-y-6">
            {/* Quick Stats Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Total Students', value: 920 },
                { label: 'New This Month', value: 15 },
                { label: 'Graduating', value: 45 },
                { label: 'Probation', value: 8 },
              ].map((stat, index) => (
                <Card key={index} className="p-4">
                  <p className="text-sm text-gray-500">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                </Card>
              ))}
            </div>

            {/* Students List */}
            <Card className="p-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <h3 className="text-lg font-semibold text-gray-800">Student List</h3>
                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder="Search students..."
                    className="input py-2 text-sm"
                  />
                  <Link to="/school-admin/students/new">
                    <Button>Add Student</Button>
                  </Link>
                </div>
              </div>
              <div className="table-container">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Student</th>
                      <th>Admission No.</th>
                      <th>Class</th>
                      <th>Gender</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.length > 0 ? students.map((student) => (
                      <tr key={student.id}>
                        <td>
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 font-medium text-sm">
                              {student.first_name.charAt(0)}{student.last_name.charAt(0)}
                            </div>
                            <div>
                              <p className="font-medium text-gray-800">{student.first_name} {student.last_name}</p>
                              <p className="text-xs text-gray-500">{student.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="text-gray-600">{student.admission_number}</td>
                        <td className="text-gray-600">{student.stream || 'N/A'}</td>
                        <td className="text-gray-600 capitalize">{student.gender}</td>
                        <td>
                          <Badge variant={student.status === 'active' ? 'success' : 'warning'} size="sm">
                            {student.status}
                          </Badge>
                        </td>
                        <td>
                          <Link to={`/school-admin/students/${student.id}`} className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                            View
                          </Link>
                        </td>
                      </tr>
                    )) : (
                      // Demo data
                      [
                        { name: 'John Kamau', adm: 'ADM001', class: 'Grade 5A', gender: 'male', status: 'active' },
                        { name: 'Mary Njeri', adm: 'ADM002', class: 'Grade 4B', gender: 'female', status: 'active' },
                        { name: 'Peter Ochieng', adm: 'ADM003', class: 'Grade 6A', gender: 'male', status: 'active' },
                        { name: 'Grace Wanjiku', adm: 'ADM004', class: 'Grade 5B', gender: 'female', status: 'active' },
                        { name: 'James Mwangi', adm: 'ADM005', class: 'Grade 3A', gender: 'male', status: 'active' },
                      ].map((student, index) => (
                        <tr key={index}>
                          <td>
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 font-medium text-sm">
                                {student.name.split(' ').map(n => n[0]).join('')}
                              </div>
                              <span className="font-medium text-gray-800">{student.name}</span>
                            </div>
                          </td>
                          <td className="text-gray-600">{student.adm}</td>
                          <td className="text-gray-600">{student.class}</td>
                          <td className="text-gray-600 capitalize">{student.gender}</td>
                          <td>
                            <Badge variant="success" size="sm">{student.status}</Badge>
                          </td>
                          <td>
                            <Link to={`/school-admin/students/${index + 1}`} className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                              View
                            </Link>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'teachers' && (
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-800">Teaching Staff</h3>
              <Link to="/school-admin/teachers/new">
                <Button>Add Teacher</Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { name: 'Mr. David Kimani', subject: 'Mathematics', classes: 'Grade 5A, 6B', status: 'active' },
                { name: 'Mrs. Sarah Njoki', subject: 'English', classes: 'Grade 4A, 5B', status: 'active' },
                { name: 'Mr. Peter Otieno', subject: 'Science', classes: 'Grade 3A, 4A', status: 'active' },
                { name: 'Mrs. Grace Muthoni', subject: 'Kiswahili', classes: 'Grade 5A, 6A', status: 'active' },
                { name: 'Mr. John Kipchoge', subject: 'Social Studies', classes: 'Grade 4B, 5B', status: 'on_leave' },
                { name: 'Ms. Ann Wambui', subject: 'CRE', classes: 'All Classes', status: 'active' },
              ].map((teacher, index) => (
                <Card key={index} className="p-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-secondary-500 to-accent-500 rounded-full flex items-center justify-center text-white font-semibold">
                      {teacher.name.split(' ').slice(1).map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-800">{teacher.name}</p>
                      <p className="text-sm text-gray-500">{teacher.subject}</p>
                      <p className="text-xs text-gray-400 mt-1">{teacher.classes}</p>
                    </div>
                    <Badge variant={teacher.status === 'active' ? 'success' : 'warning'} size="sm">
                      {teacher.status}
                    </Badge>
                  </div>
                </Card>
              ))}
            </div>
          </Card>
        )}

        {activeTab === 'finance' && (
          <div className="space-y-6">
            {/* Financial Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Total Fee Expected', value: 'KSh 4.5M', color: 'primary' },
                { label: 'Collected This Term', value: 'KSh 3.2M', color: 'success' },
                { label: 'Pending Payments', value: 'KSh 1.3M', color: 'warning' },
                { label: 'Defaulters', value: '45 Students', color: 'error' },
              ].map((stat, index) => (
                <Card key={index} className="p-4">
                  <p className="text-sm text-gray-500">{stat.label}</p>
                  <p className={`text-2xl font-bold mt-1 text-${stat.color}-600`}>{stat.value}</p>
                </Card>
              ))}
            </div>

            {/* Collection Chart */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Fee Collection Trend</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={[
                    { month: 'Jan', collected: 320000, expected: 450000 },
                    { month: 'Feb', collected: 380000, expected: 450000 },
                    { month: 'Mar', collected: 420000, expected: 450000 },
                    { month: 'Apr', collected: 350000, expected: 450000 },
                    { month: 'May', collected: 400000, expected: 450000 },
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="month" tick={{ fill: '#6B7280', fontSize: 12 }} />
                    <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} />
                    <Tooltip />
                    <Legend />
                    <Area type="monotone" dataKey="collected" name="Collected" stroke="#22C55E" fill="#22C55E20" strokeWidth={2} />
                    <Area type="monotone" dataKey="expected" name="Expected" stroke="#2563EB" fill="#2563EB20" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>
        )}
      </div>
    </Layout>
  );
}
