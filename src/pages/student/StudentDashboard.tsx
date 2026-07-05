import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  ClipboardList,
  FileText,
  Clock,
  BookOpen,
  Trophy,
  TrendingUp,
  Bell,
  CheckCircle,
  AlertCircle,
  BarChart2,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts';
import Layout from '../../components/Layout';
import { Card, StatCard, Badge, Button, Tabs } from '../../components/ui';

const timetableData = [
  { day: 'Monday', periods: ['Mathematics', 'English', 'Science', 'Kiswahili', 'CRE', 'Art'] },
  { day: 'Tuesday', periods: ['English', 'Mathematics', 'Social Studies', 'Science', 'PE', 'Music'] },
  { day: 'Wednesday', periods: ['Science', 'Kiswahili', 'Mathematics', 'English', 'Computing', 'Art'] },
  { day: 'Thursday', periods: ['Social Studies', 'Mathematics', 'CRE', 'Kiswahili', 'English', 'PE'] },
  { day: 'Friday', periods: ['Mathematics', 'Science', 'English', 'Social Studies', 'Library', 'Assembly'] },
];

const myResults = [
  { subject: 'Mathematics', marks: 88, grade: 'A', trend: '+5' },
  { subject: 'English', marks: 82, grade: 'A-', trend: '+3' },
  { subject: 'Science', marks: 90, grade: 'A+', trend: '+2' },
  { subject: 'Kiswahili', marks: 75, grade: 'B+', trend: '-2' },
  { subject: 'Social Studies', marks: 85, grade: 'A', trend: '+4' },
  { subject: 'CRE', marks: 92, grade: 'A+', trend: '+1' },
];

const assignments = [
  { id: 1, title: 'Algebra Exercise 5.2', subject: 'Mathematics', dueDate: 'Mar 15', status: 'pending', score: null },
  { id: 2, title: 'Essay Writing', subject: 'English', dueDate: 'Mar 12', status: 'submitted', score: null },
  { id: 3, title: 'Science Project', subject: 'Science', dueDate: 'Mar 20', status: 'pending', score: null },
  { id: 4, title: 'Vocabulary Test', subject: 'Kiswahili', dueDate: 'Mar 10', status: 'graded', score: 85 },
];

const announcements = [
  { id: 1, title: 'Mid-Term Exams', message: 'Exams begin on March 15th. Prepare well!', date: 'Today', type: 'exam' },
  { id: 2, title: 'Sports Day', message: 'Annual sports day on March 25th.', date: 'Yesterday', type: 'event' },
  { id: 3, title: 'Library Hours', message: 'Extended library hours during exam week.', date: '2 days ago', type: 'general' },
];

export default function StudentDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    {
      title: 'My Rank',
      value: '3rd',
      subtitle: 'Out of 42 in class',
      icon: <Trophy size={24} />,
      color: 'accent' as const,
    },
    {
      title: 'Average Score',
      value: '85.3%',
      subtitle: 'This term',
      icon: <TrendingUp size={24} />,
      trend: { value: 4, isPositive: true },
      color: 'success' as const,
    },
    {
      title: 'Attendance',
      value: '96%',
      subtitle: 'This term',
      icon: <ClipboardList size={24} />,
      color: 'primary' as const,
    },
    {
      title: 'Assignments',
      value: '12/15',
      subtitle: 'Completed',
      icon: <FileText size={24} />,
      color: 'secondary' as const,
    },
  ];

  const radarData = myResults.map(r => ({
    subject: r.subject,
    score: r.marks,
    fullMark: 100,
  }));

  return (
    <Layout title="Student Dashboard" subtitle="Welcome back! Keep up the great work!">
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>

        {/* Tabs */}
        <Tabs
          tabs={[
            { id: 'overview', label: 'Overview' },
            { id: 'timetable', label: 'Timetable' },
            { id: 'results', label: 'My Results' },
            { id: 'assignments', label: 'Assignments' },
          ]}
          activeTab={activeTab}
          onChange={setActiveTab}
        />

        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Today's Schedule */}
            <Card className="lg:col-span-2 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Today's Schedule</h3>
                <span className="text-sm text-gray-500">{new Date().toLocaleDateString('en-US', { weekday: 'long' })}</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-primary-50 border border-primary-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock size={16} className="text-primary-600" />
                    <span className="text-sm font-medium text-primary-600">Morning</span>
                  </div>
                  <p className="font-medium text-gray-800">Mathematics</p>
                  <p className="text-xs text-gray-500">08:00 - 09:30</p>
                </div>
                <div className="p-4 bg-secondary-50 border border-secondary-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock size={16} className="text-secondary-600" />
                    <span className="text-sm font-medium text-secondary-600">Mid-day</span>
                  </div>
                  <p className="font-medium text-gray-800">Science</p>
                  <p className="text-xs text-gray-500">10:00 - 11:30</p>
                </div>
                <div className="p-4 bg-accent-50 border border-accent-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock size={16} className="text-accent-600" />
                    <span className="text-sm font-medium text-accent-600">Afternoon</span>
                  </div>
                  <p className="font-medium text-gray-800">English</p>
                  <p className="text-xs text-gray-500">14:00 - 15:30</p>
                </div>
              </div>
            </Card>

            {/* Performance Radar */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Subject Performance</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="#E5E7EB" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#6B7280', fontSize: 12 }} />
                    <PolarRadiusAxis domain={[0, 100]} tick={{ fill: '#6B7280', fontSize: 10 }} />
                    <Radar name="Score" dataKey="score" stroke="#2563EB" fill="#2563EB" fillOpacity={0.3} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </Card>

            {/* Recent Results */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Recent Results</h3>
                <Link to="/student/results">
                  <Button variant="ghost" size="sm">View All</Button>
                </Link>
              </div>
              <div className="space-y-3">
                {myResults.slice(0, 4).map((result, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-800">{result.subject}</p>
                      <p className="text-xs text-gray-500">Grade: {result.grade}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-primary-600">{result.marks}%</p>
                      <span className={`text-xs ${result.trend.startsWith('+') ? 'text-success-600' : 'text-error-600'}`}>
                        {result.trend}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Assignments Due */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Assignments Due</h3>
                <Badge variant="warning">{assignments.filter(a => a.status === 'pending').length}</Badge>
              </div>
              <div className="space-y-3">
                {assignments.filter(a => a.status === 'pending').slice(0, 3).map((assignment) => (
                  <div key={assignment.id} className="flex items-start gap-3 p-3 bg-warning-50 rounded-lg">
                    <AlertCircle size={18} className="text-warning-600 flex-shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-800 truncate">{assignment.title}</p>
                      <p className="text-xs text-gray-500">{assignment.subject} - Due: {assignment.dueDate}</p>
                    </div>
                    <Link to={`/student/assignments/${assignment.id}`}>
                      <Button size="sm" variant="outline">View</Button>
                    </Link>
                  </div>
                ))}
              </div>
            </Card>

            {/* Announcements */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Announcements</h3>
                <Link to="/student/announcements">
                  <Button variant="ghost" size="sm">View All</Button>
                </Link>
              </div>
              <div className="space-y-3">
                {announcements.map((announcement) => (
                  <div key={announcement.id} className="p-3 border border-gray-100 rounded-lg">
                    <div className="flex items-start gap-2">
                      <Bell className="text-gray-400 flex-shrink-0" size={14} />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-800">{announcement.title}</p>
                        <p className="text-xs text-gray-500 mt-1">{announcement.message}</p>
                        <p className="text-xs text-gray-400 mt-2">{announcement.date}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'timetable' && (
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">Weekly Timetable</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr>
                    <th className="px-4 py-3 bg-gray-50 text-left text-sm font-semibold text-gray-600 border">Day</th>
                    {['Period 1', 'Period 2', 'Period 3', 'Period 4', 'Period 5', 'Period 6'].map((p) => (
                      <th key={p} className="px-4 py-3 bg-gray-50 text-center text-sm font-semibold text-gray-600 border min-w-[120px]">{p}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {timetableData.map((day, index) => (
                    <tr key={day.day} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-4 py-3 font-medium text-gray-800 border">{day.day}</td>
                      {day.periods.map((subject, i) => (
                        <td key={i} className="px-4 py-3 text-center text-sm text-gray-600 border">
                          <div className="inline-block px-2 py-1 rounded bg-primary-50 text-primary-700">
                            {subject}
                          </div>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {activeTab === 'results' && (
          <div className="space-y-6">
            {/* Results Summary */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Term Performance</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={myResults}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="subject" tick={{ fill: '#6B7280', fontSize: 12 }} />
                    <YAxis domain={[0, 100]} tick={{ fill: '#6B7280', fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="marks" fill="#2563EB" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>

            {/* Detailed Results */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Subject-wise Results</h3>
              <div className="table-container">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Subject</th>
                      <th>Marks</th>
                      <th>Grade</th>
                      <th>Trend</th>
                    </tr>
                  </thead>
                  <tbody>
                    {myResults.map((result, index) => (
                      <tr key={index}>
                        <td className="font-medium text-gray-800">{result.subject}</td>
                        <td>
                          <div className="flex items-center gap-2">
                            <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-primary-600 rounded-full"
                                style={{ width: `${result.marks}%` }}
                              />
                            </div>
                            <span className="text-sm font-medium text-gray-800">{result.marks}%</span>
                          </div>
                        </td>
                        <td>
                          <Badge variant={
                            result.grade.includes('A') ? 'success' :
                            result.grade.includes('B') ? 'primary' :
                            result.grade.includes('C') ? 'warning' : 'error'
                          }>
                            {result.grade}
                          </Badge>
                        </td>
                        <td className={result.trend.startsWith('+') ? 'text-success-600' : 'text-error-600'}>
                          {result.trend}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'assignments' && (
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-800">My Assignments</h3>
            </div>
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Assignment</th>
                    <th>Subject</th>
                    <th>Due Date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {assignments.map((assignment) => (
                    <tr key={assignment.id}>
                      <td>
                        <div className="flex items-center gap-3">
                          <FileText className="text-gray-400" size={18} />
                          <span className="font-medium text-gray-800">{assignment.title}</span>
                        </div>
                      </td>
                      <td className="text-gray-600">{assignment.subject}</td>
                      <td className="text-gray-600">{assignment.dueDate}</td>
                      <td>
                        <Badge variant={
                          assignment.status === 'graded' ? 'success' :
                          assignment.status === 'submitted' ? 'primary' : 'warning'
                        }>
                          {assignment.status}
                        </Badge>
                      </td>
                      <td>
                        {assignment.status === 'pending' ? (
                          <Link to={`/student/assignments/${assignment.id}`}>
                            <Button size="sm">Submit</Button>
                          </Link>
                        ) : assignment.status === 'submitted' ? (
                          <span className="text-gray-500 text-sm">Pending Review</span>
                        ) : (
                          <span className="font-medium text-success-600">{assignment.score}%</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}
      </div>
    </Layout>
  );
}
