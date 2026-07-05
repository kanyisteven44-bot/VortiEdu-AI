import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Mail, Lock, Eye, EyeOff, AlertCircle, Loader2, CheckCircle,
  GraduationCap, Users, Shield, BookOpen, Sparkles
} from 'lucide-react';
import { useAuth } from '../../lib/auth';
import { Button, Input, Card } from '../../components/ui';

export default function LoginPage() {
  const navigate = useNavigate();
  const { signIn, user, loading: authLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  useEffect(() => {
    const savedEmail = localStorage.getItem('vortiedu_remembered_email');
    if (savedEmail) {
      setEmail(savedEmail);
      setRememberMe(true);
    }
  }, []);

  useEffect(() => {
    if (user) {
      setSuccess('Login successful! Redirecting...');
      setTimeout(() => {
        navigate(`/welcome?next=${getDashboardPath(user.role)}`);
      }, 1000);
    }
  }, [user, navigate]);

  const getDashboardPath = (role: string) => {
    const routes: Record<string, string> = {
      super_admin: '/super-admin',
      school_admin: '/school-admin',
      teacher: '/teacher',
      student: '/student',
      parent: '/parent',
      accountant: '/accountant',
      attachment_student: '/attachment',
      job_applicant: '/jobs',
    };
    return routes[role] || '/';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    if (!email.trim()) {
      setError('Please enter your email address.');
      setLoading(false);
      return;
    }

    if (!password) {
      setError('Please enter your password.');
      setLoading(false);
      return;
    }

    if (rememberMe) {
      localStorage.setItem('vortiedu_remembered_email', email);
    } else {
      localStorage.removeItem('vortiedu_remembered_email');
    }

    try {
      const { error: signInError } = await signIn(email, password);
      if (signInError) {
        if (signInError.message.includes('Invalid login credentials')) {
          setError('Invalid email or password. Please try again.');
        } else if (signInError.message.includes('Email not confirmed')) {
          setError('Please verify your email address before signing in.');
        } else if (signInError.message.includes('User not found')) {
          setError('No account found with this email address.');
        } else {
          setError(signInError.message);
        }
      }
    } catch {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fillDemoAccount = (role: string, demoEmail: string) => {
    setEmail(demoEmail);
    setPassword('demo123');
    setSuccess(`Demo account loaded: ${role}`);
    setTimeout(() => setSuccess(''), 3000);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-accent-50">
        <div className="text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <img src="/VortiEdu_logo.png" alt="VortiEdu AI" className="w-12 h-12 animate-pulse object-contain" />
          </div>
          <Loader2 className="animate-spin h-6 w-6 text-primary-600 mx-auto mb-3" />
          <p className="text-gray-600 font-medium">Loading VortiEdu AI...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex">
      {/* Left side - Branding Panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary-600 via-primary-700 to-accent-600 p-12 flex-col justify-between relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-white/5 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-white/5 rounded-full blur-2xl" />
        </div>

        {/* Logo and Brand */}
        <div className="relative z-10">
          <div className="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-2xl p-4 inline-flex">
            <img src="/VortiEdu_logo.png" alt="VortiEdu AI" className="w-14 h-14 bg-white/20 rounded-xl p-2" />
            <div>
              <h1 className="text-2xl font-bold text-white">VortiEdu AI</h1>
              <p className="text-white/70 text-sm">Intelligent School Ecosystem</p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="relative z-10 space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold text-white leading-tight">
              Transform Your School with AI-Powered Education
            </h2>
            <p className="text-xl text-white/80 leading-relaxed">
              The complete digital ecosystem for schools across Kenya and Africa.
              Manage, teach, learn, and grow with intelligent tools.
            </p>
          </div>

          {/* Feature Grid */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: <GraduationCap size={24} />, label: 'Student Portal', desc: 'Learning hub' },
              { icon: <Users size={24} />, label: 'Parent Access', desc: 'Stay connected' },
              { icon: <BookOpen size={24} />, label: 'E-Learning', desc: 'Digital classes' },
              { icon: <Shield size={24} />, label: 'Secure', desc: 'Enterprise-grade' },
            ].map((feature, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center text-white mb-3">
                  {feature.icon}
                </div>
                <p className="text-white font-semibold">{feature.label}</p>
                <p className="text-white/60 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-4">
            {[
              { value: '500+', label: 'Schools' },
              { value: '150K+', label: 'Students' },
              { value: '12+', label: 'Countries' },
              { value: '99.9%', label: 'Uptime' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-white/60 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 flex items-center justify-between">
          <div>
            <p className="text-white/60 text-sm">Powered by <span className="text-white font-semibold">Vortiqora Technologies</span></p>
            <p className="text-white/40 text-xs mt-1">Founded by Stephen Kanyi - Nairobi, Kenya</p>
          </div>
          <div className="flex items-center gap-2 text-white/60 text-sm">
            <Sparkles size={14} />
            <span>AI-Powered Platform</span>
          </div>
        </div>
      </div>

      {/* Right side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12 bg-gray-50">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-8">
            <div className="inline-flex items-center gap-3 mb-4">
              <img src="/VortiEdu_logo.png" alt="VortiEdu AI" className="w-12 h-12 object-contain" />
              <div className="text-left">
                <h1 className="text-xl font-bold text-gray-800">VortiEdu AI</h1>
                <p className="text-gray-500 text-xs">School Ecosystem</p>
              </div>
            </div>
          </div>

          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Welcome Back</h2>
            <p className="text-gray-500 mt-2">Access your school ecosystem</p>
          </div>

          {/* Form Card */}
          <Card className="p-8 shadow-xl border-0">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Success Message */}
              {success && (
                <div className="flex items-start gap-3 p-4 bg-success-50 border border-success-200 rounded-xl text-success-700">
                  <CheckCircle size={18} className="flex-shrink-0 mt-0.5" />
                  <p className="text-sm font-medium">{success}</p>
                </div>
              )}

              {/* Error Message */}
              {error && (
                <div className="flex items-start gap-3 p-4 bg-error-50 border border-error-200 rounded-xl text-error-700">
                  <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />
                  <p className="text-sm">{error}</p>
                </div>
              )}

              {/* Email Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                    required
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-11 pr-12 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Options Row */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  />
                  <span className="text-sm text-gray-600">Remember me</span>
                </label>
                <Link to="/forgot-password" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                  Forgot password?
                </Link>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                fullWidth
                loading={loading}
                disabled={loading || !email.trim() || !password}
                size="lg"
                className="mt-2"
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center">
                <span className="px-4 bg-white text-gray-500 text-sm">Quick access demo accounts</span>
              </div>
            </div>

            {/* Demo Buttons */}
            <div className="grid grid-cols-2 gap-2">
              {[
                { role: 'Super Admin', email: 'superadmin@vortiedu.com' },
                { role: 'School Admin', email: 'schooladmin@demo.com' },
                { role: 'Teacher', email: 'teacher@demo.com' },
                { role: 'Student', email: 'student@demo.com' },
              ].map((demo) => (
                <button
                  key={demo.role}
                  type="button"
                  onClick={() => fillDemoAccount(demo.role, demo.email)}
                  className="flex flex-col items-center gap-1 px-4 py-3 text-xs font-medium text-gray-600 bg-gray-50 border border-gray-200 rounded-xl hover:bg-primary-50 hover:border-primary-200 hover:text-primary-700 transition-all"
                >
                  <span className="font-semibold">{demo.role}</span>
                </button>
              ))}
            </div>
          </Card>

          {/* Register Link */}
          <div className="text-center mt-6 space-y-3">
            <p className="text-sm text-gray-500">
              Don't have an account?{' '}
              <Link to="/register" className="text-primary-600 hover:text-primary-700 font-semibold">
                Create Account
              </Link>
            </p>
            <p className="text-xs text-gray-400">
              Contact us: 0117499067 | vortiedu@gmail.com
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
