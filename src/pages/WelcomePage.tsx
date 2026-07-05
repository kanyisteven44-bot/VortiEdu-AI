import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  GraduationCap, Users, Building2, CreditCard, Brain, CheckCircle,
  ArrowRight, Sparkles, Globe, Shield, BarChart3, Bell, BookOpen,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../lib/auth';
import { Button, Card } from '../components/ui';

const roleColors: Record<string, { bg: string; text: string; border: string }> = {
  super_admin:  { bg: 'bg-purple-50',   text: 'text-purple-700',  border: 'border-purple-200' },
  school_admin: { bg: 'bg-primary-50',  text: 'text-primary-700', border: 'border-primary-200' },
  teacher:      { bg: 'bg-green-50',    text: 'text-green-700',   border: 'border-green-200' },
  student:      { bg: 'bg-blue-50',     text: 'text-blue-700',    border: 'border-blue-200' },
  parent:       { bg: 'bg-orange-50',   text: 'text-orange-700',  border: 'border-orange-200' },
  accountant:   { bg: 'bg-yellow-50',   text: 'text-yellow-700',  border: 'border-yellow-200' },
};

const roleWelcome: Record<string, { title: string; subtitle: string; tips: string[]; dashPath: string }> = {
  super_admin: {
    title: 'Welcome, Super Admin!',
    subtitle: 'You manage the entire VortiEdu AI platform. Oversee schools, subscriptions, and system analytics.',
    tips: ['Create and approve schools from the Schools section', 'Monitor subscription health and revenue analytics', 'Manage users across all schools', 'Review platform-wide AI insights'],
    dashPath: '/super-admin',
  },
  school_admin: {
    title: 'Welcome, School Admin!',
    subtitle: 'You run your school\'s daily operations. Manage students, teachers, fees, and everything in between.',
    tips: ['Add students and teachers from the management sections', 'Track attendance and academic performance', 'Manage fee collection and invoicing', 'Send announcements to staff and students'],
    dashPath: '/school-admin',
  },
  teacher: {
    title: 'Welcome, Teacher!',
    subtitle: 'Your classroom, simplified. Mark attendance, upload assignments, and enter marks — all in one place.',
    tips: ['Check your today\'s class schedule on the dashboard', 'Mark attendance for each class you teach', 'Upload assignments and review submissions', 'Enter exam and CAT marks for your students'],
    dashPath: '/teacher',
  },
  student: {
    title: 'Welcome, Student!',
    subtitle: 'Your learning hub. View results, timetables, assignments and stay connected with your school.',
    tips: ['Check your timetable for today\'s lessons', 'Review your attendance and performance trends', 'Submit assignments before their deadlines', 'Read school announcements to stay updated'],
    dashPath: '/student',
  },
  parent: {
    title: 'Welcome, Parent!',
    subtitle: 'Stay close to your child\'s education. Track progress, attendance, and fee status at any time.',
    tips: ['View your child\'s real-time academic progress', 'Monitor daily attendance alerts', 'Check outstanding fee balances', 'Read school notices and announcements'],
    dashPath: '/parent',
  },
  accountant: {
    title: 'Welcome, Accountant!',
    subtitle: 'Keep the finances running smoothly. Record payments, generate receipts, and track fee collections.',
    tips: ['Record M-Pesa and bank payments quickly', 'Generate receipts for every transaction', 'View defaulters and outstanding balances', 'Export financial reports to PDF or Excel'],
    dashPath: '/accountant',
  },
};

const features = [
  { icon: <Brain size={22} className="text-accent-600" />, title: 'AI-Powered Insights', desc: 'Smart analytics and predictions' },
  { icon: <Globe size={22} className="text-secondary-600" />, title: 'Multi-School SaaS', desc: 'Built for schools across Africa' },
  { icon: <Shield size={22} className="text-success-600" />, title: 'Secure & Reliable', desc: 'Enterprise-grade security' },
  { icon: <BarChart3 size={22} className="text-primary-600" />, title: 'Real-Time Reports', desc: 'Data-driven decisions' },
  { icon: <Bell size={22} className="text-warning-600" />, title: 'Smart Notifications', desc: 'Stay always informed' },
  { icon: <BookOpen size={22} className="text-error-600" />, title: 'CBC Curriculum', desc: 'Kenya education compliant' },
];

export default function WelcomePage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [step, setStep] = useState(0);

  const role = user?.role || 'student';
  const welcome = roleWelcome[role] || roleWelcome.student;
  const colors = roleColors[role] || roleColors.student;
  const nextPath = searchParams.get('next') || welcome.dashPath;

  const steps = [
    { label: 'Welcome', done: step > 0 },
    { label: 'Quick Tour', done: step > 1 },
    { label: 'Get Started', done: step > 2 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Progress */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {steps.map((s, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium transition-all ${
                step === i ? 'bg-primary-600 text-white shadow-md shadow-primary-200' :
                s.done ? 'bg-success-100 text-success-700' : 'bg-gray-100 text-gray-500'
              }`}>
                {s.done ? <CheckCircle size={14} /> : null}
                {s.label}
              </div>
              {i < steps.length - 1 && <ChevronRight size={14} className="text-gray-400" />}
            </div>
          ))}
        </div>

        <Card className="p-8 shadow-xl border-0 animate-fade-in">
          {/* Step 0: Welcome */}
          {step === 0 && (
            <div className="text-center space-y-6">
              <div className="flex justify-center">
                <img src="/VortiEdu_logo.png" alt="VortiEdu AI" className="w-20 h-20 object-contain" />
              </div>
              <div>
                <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-3 ${colors.bg} ${colors.text} ${colors.border} border`}>
                  {role.replace('_', ' ')}
                </div>
                <h1 className="text-3xl font-bold text-gray-900">{welcome.title}</h1>
                <p className="text-gray-600 mt-2 text-lg leading-relaxed">{welcome.subtitle}</p>
              </div>
              <div className="flex items-center justify-center gap-2 text-sm text-gray-500 bg-gray-50 rounded-xl p-4">
                <Sparkles size={16} className="text-accent-500" />
                <span>Powered by AI — Vortiqora Technologies, Nairobi, Kenya</span>
              </div>
              <Button onClick={() => setStep(1)} size="lg" fullWidth className="mt-2">
                Let's Get Started <ArrowRight size={18} />
              </Button>
            </div>
          )}

          {/* Step 1: Quick Tour */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-900">Platform Highlights</h2>
                <p className="text-gray-500 mt-1">Here's what makes VortiEdu AI powerful</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {features.map((f, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                    <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center flex-shrink-0">
                      {f.icon}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">{f.title}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex gap-3">
                <Button variant="ghost" onClick={() => setStep(0)} className="flex-1">Back</Button>
                <Button onClick={() => setStep(2)} className="flex-2 flex-[2]">
                  Your Tips <ArrowRight size={16} />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Role-specific tips */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-900">Your Quick-Start Guide</h2>
                <p className="text-gray-500 mt-1">Top things to do as a {role.replace('_', ' ')}</p>
              </div>
              <div className="space-y-3">
                {welcome.tips.map((tip, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 border border-gray-100 rounded-xl hover:border-primary-200 hover:bg-primary-50/30 transition-all">
                    <div className="w-7 h-7 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 text-primary-600 font-bold text-sm">
                      {i + 1}
                    </div>
                    <p className="text-sm text-gray-700 leading-relaxed">{tip}</p>
                  </div>
                ))}
              </div>
              <div className="flex gap-3">
                <Button variant="ghost" onClick={() => setStep(1)} className="flex-1">Back</Button>
                <Button onClick={() => navigate(nextPath)} className="flex-[2]">
                  Open Dashboard <ArrowRight size={16} />
                </Button>
              </div>
            </div>
          )}
        </Card>

        <p className="text-center text-xs text-gray-400 mt-6">
          VortiEdu AI · Vortiqora Technologies · Nairobi, Kenya · vortiedu@gmail.com
        </p>
      </div>
    </div>
  );
}
