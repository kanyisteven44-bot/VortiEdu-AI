import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Users,
  ClipboardList,
  FileText,
  Clock,
  Calendar,
  CheckCircle,
  AlertCircle,
  Send,
  Bell,
  MessageSquare,
  TrendingUp,
} from 'lucide-react';
import Layout from '../../components/Layout';
import { Card, StatCard, Badge, Button, Tabs } from '../../components/ui';

const todaySchedule = [
  { id: 1, subject: 'Mathematics', class: 'Grade 5A', time: '08:00 - 09:30', room: 'Room 101', status: 'completed' },
  { id: 2, subject: 'Mathematics', class: 'Grade 6B', time: '10:00 - 11:30', room: 'Room 203', status: 'ongoing' },
  { id: 3, subject: 'Science', class: 'Grade 4A', time: '12:30 - 14:00', room: 'Lab 2', status: 'upcoming' },
  { id: 4, subject: 'Mathematics', class: 'Grade 5B', time: '14:30 - 16:00', room: 'Room 102', status: 'upcoming' },
];

const pendingTasks = [
  { id: 1, title: 'Mark Attendance - Grade 6B', type: 'attendance', deadline: 'Today 5:00 PM', priority: 'high' },
  { id: 2, title: 'Grade Assignment - Grade 5A', type: 'grading', deadline: 'Tomorrow', priority: 'medium' },
  { id: 3, title: 'Enter CAT Marks - Science', type: 'marks', deadline: 'March 15', priority: 'low' },
  { id: 4, title: 'Prepare Lesson Plan', type: 'planning', deadline: 'March 10', priority: 'medium' },
];

const recentAssignments = [
  { id: 1, title: 'Algebra Exercise 5.2', class: 'Grade 5A', subject: 'Mathematics', submitted: 35, total: 42, deadline: 'Mar 15' },
  { id: 2, title: 'Fractions Quiz', class: 'Grade 6B', subject: 'Mathematics', submitted: 28, total: 38, deadline: 'Mar 12' },
  { id: 3, title: 'Science Project', class: 'Grade 4A', subject: 'Science', submitted: 18, total: 25, deadline: 'Mar 20' },
];

export default function TeacherDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    {
      title: 'My Classes',
      value: 4,
      subtitle: 'Teaching today',
      icon: <BookOpen size={24} />,
      color: 'primary' as const,
    },
    {
      title: 'Total Students',
      value: 156,
      subtitle: 'In my classes',
      icon: <Users size={24} />,
      color: 'secondary' as const,
    },
    {
      title: 'Pending Grading',
      value: 23,
      subtitle: 'Assignments',
      icon: <ClipboardList size={24} />,
      color: 'warning' as const,
    },
    {
      title: 'Attendance Today',
      value: '94%',
      subtitle: 'Marked',
      icon: <CheckCircle size={24} />,
      color: 'success' as const,
    },
  ];

  return (
    <Layout title="Teacher Dashboard" subtitle="Welcome back! Here's your day at a glance">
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
            { id: 'classes', label: 'My Classes' },
            { id: 'tasks', label: 'Tasks', count: 4 },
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
                <Link to="/teacher/timetable">
                  <Button variant="ghost" size="sm">View Full Timetable</Button>
                </Link>
              </div>
              <div className="space-y-3">
                {todaySchedule.map((item) => (
                  <div
                    key={item.id}
                    className={`flex items-center gap-4 p-4 rounded-lg border ${
                      item.status === 'ongoing'
                        ? 'bg-primary-50 border-primary-200'
                        : item.status === 'completed'
                        ? 'bg-gray-50 border-gray-200'
                        : 'bg-white border-gray-200'
                    }`}
                  >
                    <div className={`w-3 h-3 rounded-full ${
                      item.status === 'completed' ? 'bg-success-500' :
                      item.status === 'ongoing' ? 'bg-primary-500 animate-pulse' :
                      'bg-gray-300'
                    }`} />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-gray-800">{item.subject}</p>
                        {item.status === 'ongoing' && (
                          <Badge variant="primary" size="sm">Now</Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-500">{item.class} - {item.room}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-800">{item.time}</p>
                      <Badge
                        variant={item.status === 'completed' ? 'success' : item.status === 'ongoing' ? 'primary' : 'secondary'}
                        size="sm"
                      >
                        {item.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Quick Actions */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Link to="/teacher/attendance" className="block">
                  <Button fullWidth variant="outline" className="justify-start">
                    <ClipboardList size={18} />
                    Mark Attendance
                  </Button>
                </Link>
                <Link to="/teacher/assignments/new" className="block">
                  <Button fullWidth variant="outline" className="justify-start">
                    <FileText size={18} />
                    Create Assignment
                  </Button>
                </Link>
                <Link to="/teacher/marks" className="block">
                  <Button fullWidth variant="outline" className="justify-start">
                    <TrendingUp size={18} />
                    Enter Marks
                  </Button>
                </Link>
                <Link to="/teacher/announcements/new" className="block">
                  <Button fullWidth variant="outline" className="justify-start">
                    <Bell size={18} />
                    Send Announcement
                  </Button>
                </Link>
              </div>
            </Card>

            {/* Pending Tasks */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Pending Tasks</h3>
                <Badge variant="warning">{pendingTasks.length}</Badge>
              </div>
              <div className="space-y-3">
                {pendingTasks.map((task) => (
                  <div key={task.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      task.priority === 'high' ? 'bg-error-100 text-error-600' :
                      task.priority === 'medium' ? 'bg-warning-100 text-warning-600' :
                      'bg-gray-200 text-gray-600'
                    }`}>
                      {task.type === 'attendance' ? <CheckCircle size={16} /> :
                       task.type === 'grading' ? <FileText size={16} /> :
                       task.type === 'marks' ? <TrendingUp size={16} /> :
                       <Calendar size={16} />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">{task.title}</p>
                      <p className="text-xs text-gray-500">{task.deadline}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Recent Assignments */}
            <Card className="lg:col-span-2 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Recent Assignments</h3>
                <Link to="/teacher/assignments">
                  <Button variant="ghost" size="sm">View All</Button>
                </Link>
              </div>
              <div className="table-container">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Assignment</th>
                      <th>Class</th>
                      <th>Submissions</th>
                      <th>Deadline</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentAssignments.map((assignment) => (
                      <tr key={assignment.id}>
                        <td className="font-medium text-gray-800">{assignment.title}</td>
                        <td className="text-gray-600">{assignment.class}</td>
                        <td>
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-primary-600 rounded-full"
                                style={{ width: `${(assignment.submitted / assignment.total) * 100}%` }}
                              />
                            </div>
                            <span className="text-sm text-gray-600">{assignment.submitted}/{assignment.total}</span>
                          </div>
                        </td>
                        <td className="text-gray-600">{assignment.deadline}</td>
                        <td>
                          <Badge variant={assignment.submitted === assignment.total ? 'success' : 'warning'} size="sm">
                            {assignment.submitted === assignment.total ? 'Complete' : 'In Progress'}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'classes' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'Grade 5A', subject: 'Mathematics', students: 42, nextLesson: '08:00 AM' },
              { name: 'Grade 6B', subject: 'Mathematics', students: 38, nextLesson: '10:00 AM' },
              { name: 'Grade 4A', subject: 'Science', students: 25, nextLesson: '12:30 PM' },
              { name: 'Grade 5B', subject: 'Mathematics', students: 35, nextLesson: '02:30 PM' },
            ].map((cls, index) => (
              <Card key={index} className="p-5 hover:shadow-md transition-shadow cursor-pointer">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                    {cls.name.charAt(0)}{cls.name.split('')[1]}
                  </div>
                  <Badge variant="primary">{cls.subject}</Badge>
                </div>
                <h4 className="font-semibold text-gray-800 text-lg">{cls.name}</h4>
                <p className="text-sm text-gray-500 mt-1">{cls.students} students</p>
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock size={14} />
                    <span>Next: {cls.nextLesson}</span>
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <Link to={`/teacher/classes/${index + 1}/attendance`} className="flex-1">
                    <Button size="sm" fullWidth variant="outline">Attendance</Button>
                  </Link>
                  <Link to={`/teacher/classes/${index + 1}/marks`} className="flex-1">
                    <Button size="sm" fullWidth variant="outline">Marks</Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        )}

        {activeTab === 'tasks' && (
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">All Pending Tasks</h3>
            <div className="space-y-4">
              {pendingTasks.map((task) => (
                <div key={task.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className={`w-2 h-10 rounded-full ${
                    task.priority === 'high' ? 'bg-error-500' :
                    task.priority === 'medium' ? 'bg-warning-500' :
                    'bg-gray-400'
                  }`} />
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">{task.title}</p>
                    <p className="text-sm text-gray-500">Deadline: {task.deadline}</p>
                  </div>
                  <Badge variant={
                    task.priority === 'high' ? 'error' :
                    task.priority === 'medium' ? 'warning' : 'secondary'
                  }>
                    {task.priority}
                  </Badge>
                  <Button size="sm">Complete</Button>
                </div>
              ))}
            </div>
          </Card>
        )}

        {activeTab === 'assignments' && (
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-800">Assignments</h3>
              <Link to="/teacher/assignments/new">
                <Button>Create Assignment</Button>
              </Link>
            </div>
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Assignment</th>
                    <th>Class</th>
                    <th>Subject</th>
                    <th>Submissions</th>
                    <th>Deadline</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentAssignments.map((assignment) => (
                    <tr key={assignment.id}>
                      <td>
                        <div className="flex items-center gap-3">
                          <FileText className="text-gray-400" size={18} />
                          <span className="font-medium text-gray-800">{assignment.title}</span>
                        </div>
                      </td>
                      <td className="text-gray-600">{assignment.class}</td>
                      <td className="text-gray-600">{assignment.subject}</td>
                      <td>
                        <div className="flex items-center gap-2">
                          <div className="w-20 h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary-600 rounded-full"
                              style={{ width: `${(assignment.submitted / assignment.total) * 100}%` }}
                            />
                          </div>
                          <span className="text-sm text-gray-600">{assignment.submitted}/{assignment.total}</span>
                        </div>
                      </td>
                      <td className="text-gray-600">{assignment.deadline}</td>
                      <td>
                        <Badge variant={assignment.submitted === assignment.total ? 'success' : 'warning'} size="sm">
                          {assignment.submitted === assignment.total ? 'Complete' : 'Open'}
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
