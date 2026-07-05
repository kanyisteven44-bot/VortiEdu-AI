import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  User,
  TrendingUp,
  ClipboardList,
  DollarSign,
  Calendar,
  Bell,
  BookOpen,
  Trophy,
  CheckCircle,
  AlertCircle,
  Clock,
  CreditCard,
} from 'lucide-react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import Layout from '../../components/Layout';
import { Card, StatCard, Badge, Button, Tabs } from '../../components/ui';

const performanceData = [
  { month: 'Jan', score: 75 },
  { month: 'Feb', score: 78 },
  { month: 'Mar', score: 82 },
  { month: 'Apr', score: 85 },
  { month: 'May', score: 83 },
];

const attendanceData = [
  { month: 'Jan', present: 95 },
  { month: 'Feb', present: 92 },
  { month: 'Mar', present: 96 },
  { month: 'Apr', present: 94 },
  { month: 'May', present: 97 },
];

const children = [
  {
    name: 'John Kamau',
    class: 'Grade 5A',
    admission: 'ADM001',
    gender: 'male',
    avgScore: 85,
    attendance: 96,
  },
];

const feeStatus = [
  { term: 'Term 1 2024', amount: 45000, paid: 45000, status: 'paid', dueDate: 'Jan 15' },
  { term: 'Term 2 2024', amount: 45000, paid: 25000, status: 'partial', dueDate: 'May 1' },
  { term: 'Term 3 2024', amount: 45000, paid: 0, status: 'pending', dueDate: 'Sep 1' },
];

const upcomingEvents = [
  { title: 'Parent-Teacher Meeting', date: 'Mar 20', type: 'meeting' },
  { title: 'Mid-Term Exams Begin', date: 'Mar 15', type: 'exam' },
  { title: 'Sports Day', date: 'Mar 25', type: 'event' },
];

export default function ParentDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedChild, setSelectedChild] = useState(0);

  const stats = [
    {
      title: "Children",
      value: children.length,
      subtitle: "Enrolled",
      icon: <User size={24} />,
      color: 'primary' as const,
    },
    {
      title: "Avg Performance",
      value: children[selectedChild].avgScore + '%',
      subtitle: "Current term",
      icon: <TrendingUp size={24} />,
      trend: { value: 4, isPositive: true },
      color: 'success' as const,
    },
    {
      title: "Attendance",
      value: children[selectedChild].attendance + '%',
      subtitle: "This term",
      icon: <ClipboardList size={24} />,
      color: 'secondary' as const,
    },
    {
      title: "Fee Balance",
      value: 'KSh 65K',
      subtitle: "Outstanding",
      icon: <DollarSign size={24} />,
      color: 'warning' as const,
    },
  ];

  return (
    <Layout title="Parent Portal" subtitle="Stay updated with your child's progress">
      <div className="space-y-6">
        {/* Child Selector */}
        {children.length > 1 && (
          <div className="flex gap-4">
            {children.map((child, index) => (
              <button
                key={index}
                onClick={() => setSelectedChild(index)}
                className={`flex items-center gap-3 px-4 py-2 rounded-lg border transition-colors ${
                  selectedChild === index
                    ? 'border-primary-500 bg-primary-50 text-primary-600'
                    : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white font-medium text-sm">
                  {child.name.split(' ').map(n => n[0]).join('')}
                </div>
                <span className="font-medium">{child.name}</span>
              </button>
            ))}
          </div>
        )}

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
            { id: 'progress', label: 'Progress' },
            { id: 'attendance', label: 'Attendance' },
            { id: 'fees', label: 'Fees' },
          ]}
          activeTab={activeTab}
          onChange={setActiveTab}
        />

        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Child Info Card */}
            <Card className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                  {children[selectedChild].name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">{children[selectedChild].name}</h3>
                  <p className="text-sm text-gray-500">{children[selectedChild].class}</p>
                  <Badge variant="primary" size="sm">{children[selectedChild].admission}</Badge>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                <div>
                  <p className="text-xs text-gray-500">Average Score</p>
                  <p className="text-xl font-bold text-gray-800">{children[selectedChild].avgScore}%</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Attendance</p>
                  <p className="text-xl font-bold text-gray-800">{children[selectedChild].attendance}%</p>
                </div>
              </div>
            </Card>

            {/* Performance Trend */}
            <Card className="lg:col-span-2 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Performance Trend</h3>
                <span className="text-sm text-gray-500">Last 5 months</span>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={performanceData}>
                    <defs>
                      <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22C55E" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="month" tick={{ fill: '#6B7280', fontSize: 12 }} />
                    <YAxis domain={[0, 100]} tick={{ fill: '#6B7280', fontSize: 12 }} />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="score"
                      stroke="#22C55E"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorScore)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Card>

            {/* Upcoming Events */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Upcoming Events</h3>
              <div className="space-y-3">
                {upcomingEvents.map((event, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className={`w-2 h-2 rounded-full mt-2 ${
                      event.type === 'exam' ? 'bg-warning-500' :
                      event.type === 'meeting' ? 'bg-primary-500' : 'bg-success-500'
                    }`} />
                    <div>
                      <p className="font-medium text-gray-800">{event.title}</p>
                      <p className="text-xs text-gray-500">{event.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Fee Summary */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Fee Summary</h3>
              <div className="space-y-3">
                {feeStatus.slice(0, 2).map((fee, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-800">{fee.term}</p>
                      <p className="text-xs text-gray-500">Due: {fee.dueDate}</p>
                    </div>
                    <div className="text-right">
                      <Badge variant={fee.status === 'paid' ? 'success' : fee.status === 'partial' ? 'warning' : 'error'}>
                        {fee.status}
                      </Badge>
                      <p className="text-sm font-medium text-gray-600 mt-1">KSh {fee.paid.toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/parent/fees">
                <Button variant="outline" fullWidth className="mt-4">View All</Button>
              </Link>
            </Card>

            {/* Recent Activity */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Activity</h3>
              <div className="space-y-4">
                {[
                  { action: 'Homework submitted', subject: 'Mathematics', time: '2 hours ago' },
                  { action: 'New result posted', subject: 'Science CAT', time: 'Yesterday' },
                  { action: 'Attendance marked', subject: 'Present', time: 'Today' },
                ].map((activity, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                      <CheckCircle size={16} className="text-success-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">{activity.action}</p>
                      <p className="text-xs text-gray-500">{activity.subject} - {activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'progress' && (
          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Subject-wise Results</h3>
              <div className="table-container">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Subject</th>
                      <th>Marks</th>
                      <th>Grade</th>
                      <th>Teacher</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { subject: 'Mathematics', marks: 88, grade: 'A', teacher: 'Mr. Kimani' },
                      { subject: 'English', marks: 82, grade: 'A-', teacher: 'Mrs. Njoki' },
                      { subject: 'Science', marks: 90, grade: 'A+', teacher: 'Mr. Otieno' },
                      { subject: 'Kiswahili', marks: 75, grade: 'B+', teacher: 'Mrs. Muthoni' },
                      { subject: 'Social Studies', marks: 85, grade: 'A', teacher: 'Mr. Kipchoge' },
                    ].map((result, index) => (
                      <tr key={index}>
                        <td className="font-medium text-gray-800">{result.subject}</td>
                        <td>
                          <div className="flex items-center gap-2">
                            <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-primary-600 rounded-full"
                                style={{ width: `${result.marks}%` }}
                              />
                            </div>
                            <span className="text-sm text-gray-600">{result.marks}%</span>
                          </div>
                        </td>
                        <td>
                          <Badge variant={
                            result.grade.includes('A') ? 'success' : result.grade.includes('B') ? 'primary' : 'warning'
                          }>
                            {result.grade}
                          </Badge>
                        </td>
                        <td className="text-gray-600">{result.teacher}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'attendance' && (
          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Attendance Trend</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={attendanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="month" tick={{ fill: '#6B7280', fontSize: 12 }} />
                    <YAxis domain={[80, 100]} tick={{ fill: '#6B7280', fontSize: 12 }} />
                    <Tooltip />
                    <Line type="monotone" dataKey="present" stroke="#2563EB" strokeWidth={2} dot={{ fill: '#2563EB' }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Monthly Details</h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {attendanceData.map((month, index) => (
                  <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="text-2xl font-bold text-gray-800">{month.present}%</p>
                    <p className="text-sm text-gray-500">{month.month}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'fees' && (
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-800">Fee Payments</h3>
              <Button variant="outline">
                <CreditCard size={18} />
                Pay Now
              </Button>
            </div>
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Term</th>
                    <th>Amount</th>
                    <th>Paid</th>
                    <th>Balance</th>
                    <th>Due Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {feeStatus.map((fee, index) => (
                    <tr key={index}>
                      <td className="font-medium text-gray-800">{fee.term}</td>
                      <td className="text-gray-600">KSh {fee.amount.toLocaleString()}</td>
                      <td className="text-gray-600">KSh {fee.paid.toLocaleString()}</td>
                      <td className="text-gray-600">KSh {(fee.amount - fee.paid).toLocaleString()}</td>
                      <td className="text-gray-600">{fee.dueDate}</td>
                      <td>
                        <Badge variant={
                          fee.status === 'paid' ? 'success' :
                          fee.status === 'partial' ? 'warning' : 'error'
                        }>
                          {fee.status}
                        </Badge>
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
