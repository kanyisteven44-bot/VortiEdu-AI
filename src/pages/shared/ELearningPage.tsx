import { useState } from 'react';
import {
  BookOpen, Video, FileText, Clock, Play, CheckCircle, Users,
  Award, Upload, Search, ChevronRight, Plus, BarChart3,
  Download, MessageSquare
} from 'lucide-react';
import Layout from '../../components/Layout';
import { Card, Button, Badge, Input, Modal, Select } from '../../components/ui';
import { useAuth } from '../../lib/auth';

interface Course {
  id: string;
  title: string;
  subject: string;
  teacher: string;
  thumbnail: string;
  lessons: number;
  duration: string;
  progress: number;
  students: number;
  description: string;
}

interface Lesson {
  id: string;
  title: string;
  type: 'video' | 'document' | 'quiz';
  duration: string;
  completed: boolean;
}

const courses: Course[] = [
  {
    id: '1',
    title: 'Mathematics Form 3 - Algebra',
    subject: 'Mathematics',
    teacher: 'Mrs. Sarah Njoki',
    thumbnail: 'https://images.pexels.com/photo-1509228468515-456a5d9285b6?auto=compress&cs=tinysrgb&w=400',
    lessons: 24,
    duration: '12 hours',
    progress: 45,
    students: 128,
    description: 'Complete algebra course covering linear equations, quadratic functions, and polynomials.',
  },
  {
    id: '2',
    title: 'Physics - Mechanics and Motion',
    subject: 'Physics',
    teacher: 'Mr. David Kimani',
    thumbnail: 'https://images.pexels.com/photo-373543139-3?auto=compress&cs=tinysrgb&w=400',
    lessons: 18,
    duration: '9 hours',
    progress: 20,
    students: 85,
    description: 'Learn the fundamental concepts of mechanics, including Newton\'s laws of motion.',
  },
  {
    id: '3',
    title: 'English Composition',
    subject: 'English',
    teacher: 'Ms. Grace Wanjiku',
    thumbnail: 'https://images.pexels.com/photo-145651318466-2529a5bae445?auto=compress&cs=tinysrgb&w=400',
    lessons: 16,
    duration: '8 hours',
    progress: 80,
    students: 156,
    description: 'Master essay writing, creative writing, and effective communication skills.',
  },
];

const lessons: Lesson[] = [
  { id: '1', title: 'Introduction to Linear Equations', type: 'video', duration: '15 min', completed: true },
  { id: '2', title: 'Solving Simple Equations', type: 'video', duration: '20 min', completed: true },
  { id: '3', title: 'Practice Problems: Linear Equations', type: 'document', duration: '30 min', completed: true },
  { id: '4', title: 'Quadratic Functions Overview', type: 'video', duration: '25 min', completed: false },
  { id: '5', title: 'Graphing Quadratic Functions', type: 'video', duration: '22 min', completed: false },
  { id: '6', title: 'Quiz: Algebra Fundamentals', type: 'quiz', duration: '15 min', completed: false },
];

export default function ELearningPage() {
  const { user } = useAuth();
  const [view, setView] = useState<'courses' | 'my-courses' | 'create'>('courses');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [showLessonModal, setShowLessonModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const isTeacher = user?.role === 'teacher' || user?.role === 'school_admin' || user?.role === 'super_admin';

  const filteredCourses = courses.filter(c =>
    c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalProgress = courses.reduce((sum, c) => sum + c.progress, 0) / courses.length;

  return (
    <Layout title="E-Learning Center" subtitle="Access courses, lessons, and learning materials">
      <div className="space-y-6">
        {/* Tabs */}
        <div className="flex gap-2">
          <button
            onClick={() => setView('courses')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              view === 'courses' ? 'bg-primary-600 text-white' : 'bg-white border border-gray-200 text-gray-600'
            }`}
          >
            All Courses
          </button>
          <button
            onClick={() => setView('my-courses')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              view === 'my-courses' ? 'bg-primary-600 text-white' : 'bg-white border border-gray-200 text-gray-600'
            }`}
          >
            My Learning
          </button>
          {isTeacher && (
            <button
              onClick={() => setView('create')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                view === 'create' ? 'bg-primary-600 text-white' : 'bg-white border border-gray-200 text-gray-600'
              }`}
            >
              Create Course
            </button>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="p-4 bg-gradient-to-br from-primary-50 to-primary-100 border-primary-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
                <BookOpen size={18} className="text-white" />
              </div>
              <div>
                <p className="text-xl font-bold text-primary-700">{courses.length}</p>
                <p className="text-xs text-primary-600">Courses Available</p>
              </div>
            </div>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-success-50 to-success-100 border-success-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-success-600 rounded-xl flex items-center justify-center">
                <Award size={18} className="text-white" />
              </div>
              <div>
                <p className="text-xl font-bold text-success-700">{Math.round(totalProgress)}%</p>
                <p className="text-xs text-success-600">Average Progress</p>
              </div>
            </div>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-accent-50 to-accent-100 border-accent-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-accent-600 rounded-xl flex items-center justify-center">
                <Video size={18} className="text-white" />
              </div>
              <div>
                <p className="text-xl font-bold text-accent-700">
                  {lessons.filter(l => l.type === 'video').length}
                </p>
                <p className="text-xs text-accent-600">Video Lessons</p>
              </div>
            </div>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-warning-50 to-warning-100 border-warning-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-warning-600 rounded-xl flex items-center justify-center">
                <CheckCircle size={18} className="text-white" />
              </div>
              <div>
                <p className="text-xl font-bold text-warning-700">
                  {lessons.filter(l => l.completed).length}/{lessons.length}
                </p>
                <p className="text-xs text-warning-600">Lessons Completed</p>
              </div>
            </div>
          </Card>
        </div>

        {(view === 'courses' || view === 'my-courses') && (
          <>
            {/* Search */}
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search courses..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            {/* Courses Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(view === 'my-courses' ? courses.filter(c => c.progress > 0) : filteredCourses).map(course => (
                <Card key={course.id} className="overflow-hidden hover:shadow-lg transition-all cursor-pointer group">
                  <div className="relative h-40 bg-gray-100">
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x200?text=Course';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <Badge
                      variant="primary"
                      size="sm"
                      className="absolute top-3 right-3"
                    >
                      {course.subject}
                    </Badge>
                    {course.progress > 0 && (
                      <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80">
                        <div className="flex items-center justify-between text-white text-xs mb-1">
                          <span>Progress</span>
                          <span className="font-semibold">{course.progress}%</span>
                        </div>
                        <div className="h-1.5 bg-white/30 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary-500 rounded-full"
                            style={{ width: `${course.progress}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-800 line-clamp-2">{course.title}</h3>
                    <p className="text-sm text-gray-500 mt-1">{course.teacher}</p>
                    <div className="flex items-center gap-4 mt-3 text-xs text-gray-400">
                      <span className="flex items-center gap-1">
                        <BookOpen size={12} /> {course.lessons} lessons
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={12} /> {course.duration}
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Users size={12} />
                        <span>{course.students} students</span>
                      </div>
                      <Button
                        size="sm"
                        onClick={() => { setSelectedCourse(course); setShowLessonModal(true); }}
                      >
                        {course.progress > 0 ? 'Continue' : 'Enroll'}
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </>
        )}

        {view === 'create' && isTeacher && (
          <Card className="p-6">
            <h3 className="font-semibold text-gray-800 mb-4">Create New Course</h3>
            <div className="space-y-4">
              <Input label="Course Title" placeholder="Enter course title" required />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Select
                  label="Subject"
                  options={[
                    { value: 'mathematics', label: 'Mathematics' },
                    { value: 'physics', label: 'Physics' },
                    { value: 'chemistry', label: 'Chemistry' },
                    { value: 'biology', label: 'Biology' },
                    { value: 'english', label: 'English' },
                    { value: 'kiswahili', label: 'Kiswahili' },
                    { value: 'history', label: 'History' },
                  ]}
                />
                <Select
                  label="Target Class"
                  options={[
                    { value: 'form1', label: 'Form 1' },
                    { value: 'form2', label: 'Form 2' },
                    { value: 'form3', label: 'Form 3' },
                    { value: 'form4', label: 'Form 4' },
                  ]}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Course Description</label>
                <textarea
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                  rows={3}
                  placeholder="Describe your course content and objectives"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Course Thumbnail</label>
                <label className="flex items-center gap-2 px-4 py-3 bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl cursor-pointer hover:bg-gray-100 transition-colors">
                  <Upload size={18} className="text-gray-400" />
                  <span className="text-sm text-gray-600">Upload course image</span>
                  <input type="file" accept="image/*" className="hidden" />
                </label>
              </div>
              <Button onClick={() => setShowCreateModal(true)}>
                <Plus size={16} /> Add Lessons
              </Button>
            </div>
          </Card>
        )}
      </div>

      {/* Lesson Modal */}
      <Modal
        isOpen={showLessonModal}
        onClose={() => setShowLessonModal(false)}
        title={selectedCourse?.title || 'Course Lessons'}
        size="lg"
      >
        <div className="space-y-4">
          {lessons.map((lesson, index) => (
            <div
              key={lesson.id}
              className={`flex items-center gap-4 p-4 rounded-xl border transition-all cursor-pointer ${
                lesson.completed
                  ? 'bg-success-50 border-success-200'
                  : 'bg-gray-50 border-gray-200 hover:border-primary-200'
              }`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                lesson.completed ? 'bg-success-600 text-white' : 'bg-gray-200 text-gray-600'
              }`}>
                {lesson.completed ? <CheckCircle size={18} /> : index + 1}
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-800">{lesson.title}</p>
                <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                  {lesson.type === 'video' && <Video size={12} />}
                  {lesson.type === 'document' && <FileText size={12} />}
                  {lesson.type === 'quiz' && <BarChart3 size={12} />}
                  <span>{lesson.duration}</span>
                  <Badge size="sm" variant={lesson.type === 'video' ? 'primary' : lesson.type === 'quiz' ? 'warning' : 'secondary'}>
                    {lesson.type}
                  </Badge>
                </div>
              </div>
              <Button size="sm" variant="ghost">
                {lesson.completed ? 'Replay' : lesson.type === 'quiz' ? 'Take Quiz' : 'Play'}
              </Button>
            </div>
          ))}
        </div>
        <div className="mt-6 text-center">
          <Button fullWidth>
            <Play size={16} /> Continue Learning
          </Button>
        </div>
      </Modal>
    </Layout>
  );
}
