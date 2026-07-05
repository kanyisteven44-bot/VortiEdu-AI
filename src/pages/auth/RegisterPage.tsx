import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Mail, Lock, Eye, EyeOff, AlertCircle, Loader2, CheckCircle, User,
  Phone, Building2, GraduationCap, Users, Briefcase, FileText,
  Upload, ChevronRight, ChevronLeft, BookOpen, Award, MapPin
} from 'lucide-react';
import { useAuth } from '../../lib/auth';
import { Button, Input, Select, Card } from '../../components/ui';

type RegistrationType = 'individual' | 'school';
type UserRole = 'student' | 'parent' | 'teacher' | 'attachment_student' | 'job_applicant';

interface FormData {
  // Registration type
  registrationType: RegistrationType;
  // Individual fields
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  role: UserRole;
  profilePhoto: File | null;
  admissionNumber: string;
  childAdmissionNumber: string;
  qualification: string;
  experience: string;
  universityName: string;
  course: string;
  yearOfStudy: string;
  skills: string;
  cvFile: File | null;
  preferredLocation: string;
  // School fields
  schoolName: string;
  schoolEmail: string;
  schoolPhone: string;
  schoolType: string;
  educationLevel: string;
  curriculum: string;
  address: string;
  city: string;
  country: string;
  principalName: string;
  principalEmail: string;
  adminFirstName: string;
  adminLastName: string;
}

const initialFormData: FormData = {
  registrationType: 'individual',
  fullName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  role: 'student',
  profilePhoto: null,
  admissionNumber: '',
  childAdmissionNumber: '',
  qualification: '',
  experience: '',
  universityName: '',
  course: '',
  yearOfStudy: '',
  skills: '',
  cvFile: null,
  preferredLocation: '',
  schoolName: '',
  schoolEmail: '',
  schoolPhone: '',
  schoolType: '',
  educationLevel: '',
  curriculum: 'CBC',
  address: '',
  city: '',
  country: 'KE',
  principalName: '',
  principalEmail: '',
  adminFirstName: '',
  adminLastName: '',
};

const roleOptions = [
  { value: 'student', label: 'Student', icon: <GraduationCap size={20} />, desc: 'Join as a student' },
  { value: 'parent', label: 'Parent', icon: <Users size={20} />, desc: 'Monitor your child' },
  { value: 'teacher', label: 'Teacher', icon: <BookOpen size={20} />, desc: 'Teach at a school' },
  { value: 'attachment_student', label: 'Attachment Student', icon: <Award size={20} />, desc: 'University attachment' },
  { value: 'job_applicant', label: 'Job Applicant', icon: <Briefcase size={20} />, desc: 'Apply for teaching jobs' },
];

const qualificationOptions = [
  { value: 'p1', label: 'P1 Certificate' },
  { value: 'diploma', label: 'Diploma in Education' },
  { value: 'bed', label: 'B.Ed (Bachelor of Education)' },
  { value: 'med', label: 'M.Ed (Master of Education)' },
  { value: 'phd', label: 'PhD in Education' },
  { value: 'other', label: 'Other' },
];

const schoolTypes = [
  { value: 'primary', label: 'Primary School' },
  { value: 'secondary', label: 'Secondary School' },
  { value: 'college', label: 'College' },
  { value: 'university', label: 'University' },
  { value: 'technical', label: 'Technical Institution' },
  { value: 'international', label: 'International School' },
];

const educationLevels = [
  { value: 'pre_primary', label: 'Pre-Primary' },
  { value: 'primary', label: 'Primary' },
  { value: 'junior_secondary', label: 'Junior Secondary (CBC)' },
  { value: 'senior_secondary', label: 'Senior Secondary (CBC)' },
  { value: 'tertiary', label: 'Tertiary' },
];

const countries = [
  { value: 'KE', label: 'Kenya' },
  { value: 'UG', label: 'Uganda' },
  { value: 'TZ', label: 'Tanzania' },
  { value: 'RW', label: 'Rwanda' },
  { value: 'NG', label: 'Nigeria' },
];

export default function RegisterPage() {
  const navigate = useNavigate();
  const { signUp } = useAuth();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const updateField = (field: keyof FormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError('');
  };

  const validateIndividualStep1 = (): boolean => {
    if (!formData.fullName.trim()) {
      setError('Please enter your full name.');
      return false;
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError('Please enter a valid email address.');
      return false;
    }
    if (!formData.phone.trim() || formData.phone.length < 10) {
      setError('Please enter a valid phone number.');
      return false;
    }
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return false;
    }
    return true;
  };

  const validateSchoolStep = (currentStep: number): boolean => {
    if (currentStep === 1) {
      if (!formData.schoolName.trim()) {
        setError('School name is required.');
        return false;
      }
      if (!formData.schoolEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.schoolEmail)) {
        setError('Please enter a valid school email.');
        return false;
      }
      if (!formData.schoolPhone.trim()) {
        setError('School phone is required.');
        return false;
      }
      if (!formData.schoolType) {
        setError('Please select school type.');
        return false;
      }
      if (!formData.educationLevel) {
        setError('Please select education level.');
        return false;
      }
    }
    if (currentStep === 2) {
      if (!formData.principalName.trim()) {
        setError('Principal name is required.');
        return false;
      }
      if (!formData.principalEmail.trim()) {
        setError('Principal email is required.');
        return false;
      }
      if (!formData.address.trim() || !formData.city.trim()) {
        setError('Address and city are required.');
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    setError('');

    if (formData.registrationType === 'individual') {
      if (step === 1 && validateIndividualStep1()) {
        setStep(2);
      } else if (step === 2) {
        setStep(3);
      }
    } else {
      if (step === 1 && validateSchoolStep(1)) {
        setStep(2);
      } else if (step === 2 && validateSchoolStep(2)) {
        setStep(3);
      }
    }
  };

  const handleBack = () => {
    setStep(Math.max(1, step - 1));
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError('');

    try {
      const { error: signUpError } = await signUp(formData.email, formData.password, {
        full_name: formData.fullName,
        role: formData.registrationType === 'school' ? 'school_admin' : formData.role,
        phone: formData.phone,
      });

      if (signUpError) {
        if (signUpError.message.includes('already registered')) {
          setError('An account with this email already exists.');
        } else {
          setError(signUpError.message);
        }
        return;
      }

      setSuccess('Account created successfully! Please check your email to verify your account.');
      setTimeout(() => {
        navigate('/login');
      }, 3000);
    } catch {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const renderStepIndicator = () => {
    const totalSteps = formData.registrationType === 'individual' ? 3 : 3;
    return (
      <div className="flex items-center justify-center gap-2 mb-8">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-all ${
              step >= s ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-400'
            }`}>
              {step > s ? <CheckCircle size={18} /> : s}
            </div>
            {s < totalSteps && (
              <div className={`w-8 h-0.5 mx-2 ${step > s ? 'bg-primary-600' : 'bg-gray-200'}`} />
            )}
          </div>
        ))}
      </div>
    );
  };

  const renderTypeSelection = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-xl font-bold text-gray-800">How would you like to join?</h2>
        <p className="text-gray-500 mt-1 text-sm">Select your registration type</p>
      </div>

      <div className="grid gap-4">
        <button
          type="button"
          onClick={() => { updateField('registrationType', 'individual'); setStep(1); }}
          className={`flex items-center gap-4 p-5 rounded-xl border-2 transition-all text-left ${
            formData.registrationType === 'individual'
              ? 'border-primary-500 bg-primary-50 shadow-sm'
              : 'border-gray-200 hover:border-gray-300 bg-white'
          }`}
        >
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
            formData.registrationType === 'individual' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-500'
          }`}>
            <User size={24} />
          </div>
          <div className="flex-1">
            <p className={`font-semibold ${formData.registrationType === 'individual' ? 'text-primary-700' : 'text-gray-800'}`}>
              Individual Registration
            </p>
            <p className="text-sm text-gray-500">Student, Parent, Teacher, or Job Seeker</p>
          </div>
          <ChevronRight size={20} className="text-gray-400" />
        </button>

        <button
          type="button"
          onClick={() => { updateField('registrationType', 'school'); setStep(1); }}
          className={`flex items-center gap-4 p-5 rounded-xl border-2 transition-all text-left ${
            formData.registrationType === 'school'
              ? 'border-primary-500 bg-primary-50 shadow-sm'
              : 'border-gray-200 hover:border-gray-300 bg-white'
          }`}
        >
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
            formData.registrationType === 'school' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-500'
          }`}>
            <Building2 size={24} />
          </div>
          <div className="flex-1">
            <p className={`font-semibold ${formData.registrationType === 'school' ? 'text-primary-700' : 'text-gray-800'}`}>
              Register Your School
            </p>
            <p className="text-sm text-gray-500">New school registration (requires approval)</p>
          </div>
          <ChevronRight size={20} className="text-gray-400" />
        </button>

        <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl">
          <p className="text-sm text-amber-800">
            <strong>Note:</strong> School Admin accounts are created after school approval.
            Contact <a href="mailto:vortiedu@gmail.com" className="underline">vortiedu@gmail.com</a> for assistance.
          </p>
        </div>
      </div>
    </div>
  );

  const renderIndividualRegistration = () => (
    <>
      {step === 1 && (
        <div className="space-y-4">
          <div className="text-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">Create Your Account</h2>
            <p className="text-gray-500 text-sm">Fill in your personal information</p>
          </div>

          <Input
            label="Full Name"
            placeholder="Enter your full name"
            value={formData.fullName}
            onChange={(e) => updateField('fullName', e.target.value)}
            required
          />

          <Input
            label="Email Address"
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={(e) => updateField('email', e.target.value)}
            required
          />

          <Input
            label="Phone Number"
            placeholder="e.g., 0712345678"
            value={formData.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            required
          />

          <div className="relative">
            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Create a password (min 6 characters)"
              value={formData.password}
              onChange={(e) => updateField('password', e.target.value)}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-[38px] text-gray-400 hover:text-gray-600"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <Input
            label="Confirm Password"
            type="password"
            placeholder="Confirm your password"
            value={formData.confirmPassword}
            onChange={(e) => updateField('confirmPassword', e.target.value)}
            required
            error={formData.confirmPassword && formData.password !== formData.confirmPassword ? 'Passwords do not match' : ''}
          />
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <div className="text-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">Select Your Role</h2>
            <p className="text-gray-500 text-sm">How will you use VortiEdu AI?</p>
          </div>

          <div className="grid gap-3">
            {roleOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => updateField('role', option.value as UserRole)}
                className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${
                  formData.role === option.value
                    ? 'border-primary-500 bg-primary-50 shadow-sm'
                    : 'border-gray-200 hover:border-gray-300 bg-white'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  formData.role === option.value ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-500'
                }`}>
                  {option.icon}
                </div>
                <div className="flex-1">
                  <p className={`font-semibold ${formData.role === option.value ? 'text-primary-700' : 'text-gray-800'}`}>
                    {option.label}
                  </p>
                  <p className="text-sm text-gray-500">{option.desc}</p>
                </div>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  formData.role === option.value ? 'border-primary-600 bg-primary-600' : 'border-gray-300'
                }`}>
                  {formData.role === option.value && <CheckCircle size={12} className="text-white" />}
                </div>
              </button>
            ))}
          </div>

          {/* Role-specific fields */}
          {formData.role === 'student' && (
            <div className="pt-4 border-t border-gray-200 space-y-4">
              <Input
                label="Admission Number"
                placeholder="Enter your admission number"
                value={formData.admissionNumber}
                onChange={(e) => updateField('admissionNumber', e.target.value)}
                required
              />
            </div>
          )}

          {formData.role === 'parent' && (
            <div className="pt-4 border-t border-gray-200 space-y-4">
              <Input
                label="Child's Admission Number"
                placeholder="Enter your child's admission number"
                value={formData.childAdmissionNumber}
                onChange={(e) => updateField('childAdmissionNumber', e.target.value)}
                required
              />
            </div>
          )}

          {formData.role === 'teacher' && (
            <div className="pt-4 border-t border-gray-200 space-y-4">
              <Select
                label="Highest Qualification"
                options={qualificationOptions}
                value={formData.qualification}
                onChange={(e) => updateField('qualification', e.target.value)}
                required
              />
              <Input
                label="Years of Experience"
                type="number"
                placeholder="Years of teaching experience"
                value={formData.experience}
                onChange={(e) => updateField('experience', e.target.value)}
              />
            </div>
          )}

          {formData.role === 'attachment_student' && (
            <div className="pt-4 border-t border-gray-200 space-y-4">
              <Input
                label="University Name"
                placeholder="Enter your university"
                value={formData.universityName}
                onChange={(e) => updateField('universityName', e.target.value)}
                required
              />
              <Input
                label="Course/Program"
                placeholder="e.g., Bachelor of Education"
                value={formData.course}
                onChange={(e) => updateField('course', e.target.value)}
                required
              />
            </div>
          )}

          {formData.role === 'job_applicant' && (
            <div className="pt-4 border-t border-gray-200 space-y-4">
              <Select
                label="Highest Qualification"
                options={qualificationOptions}
                value={formData.qualification}
                onChange={(e) => updateField('qualification', e.target.value)}
                required
              />
              <Input
                label="Preferred Location"
                placeholder="e.g., Nairobi, Mombasa"
                value={formData.preferredLocation}
                onChange={(e) => updateField('preferredLocation', e.target.value)}
                required
              />
            </div>
          )}
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <div className="text-center">
            <div className="w-20 h-20 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={40} className="text-success-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-800">Review & Confirm</h2>
            <p className="text-gray-500 text-sm">Please review your information</p>
          </div>

          <div className="bg-gray-50 rounded-xl p-5 space-y-3">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-gray-500">Name</p>
                <p className="font-medium text-gray-800">{formData.fullName}</p>
              </div>
              <div>
                <p className="text-gray-500">Email</p>
                <p className="font-medium text-gray-800">{formData.email}</p>
              </div>
              <div>
                <p className="text-gray-500">Phone</p>
                <p className="font-medium text-gray-800">{formData.phone}</p>
              </div>
              <div>
                <p className="text-gray-500">Role</p>
                <p className="font-medium text-gray-800">{roleOptions.find(r => r.value === formData.role)?.label}</p>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 bg-primary-50 border border-primary-200 rounded-xl">
            <input type="checkbox" className="mt-0.5 w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500" required />
            <p className="text-sm text-gray-700">
              I agree to the{' '}
              <a href="#" className="text-primary-600 font-medium hover:underline">Terms of Service</a>
              {' '}and{' '}
              <a href="#" className="text-primary-600 font-medium hover:underline">Privacy Policy</a>
            </p>
          </div>
        </div>
      )}
    </>
  );

  const renderSchoolRegistration = () => (
    <>
      {step === 1 && (
        <div className="space-y-4">
          <div className="text-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">School Information</h2>
            <p className="text-gray-500 text-sm">Tell us about your school</p>
          </div>

          <Input
            label="School Name"
            placeholder="Enter school name"
            value={formData.schoolName}
            onChange={(e) => updateField('schoolName', e.target.value)}
            required
            icon={<Building2 size={18} />}
          />

          <Input
            label="School Email"
            type="email"
            placeholder="school@example.com"
            value={formData.schoolEmail}
            onChange={(e) => updateField('schoolEmail', e.target.value)}
            required
            icon={<Mail size={18} />}
          />

          <Input
            label="School Phone"
            placeholder="+254..."
            value={formData.schoolPhone}
            onChange={(e) => updateField('schoolPhone', e.target.value)}
            required
            icon={<Phone size={18} />}
          />

          <Select
            label="School Type"
            options={schoolTypes}
            value={formData.schoolType}
            onChange={(e) => updateField('schoolType', e.target.value)}
            required
          />

          <Select
            label="Education Level"
            options={educationLevels}
            value={formData.educationLevel}
            onChange={(e) => updateField('educationLevel', e.target.value)}
            required
          />
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <div className="text-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">Principal & Location</h2>
            <p className="text-gray-500 text-sm">School administration details</p>
          </div>

          <Input
            label="Principal Name"
            placeholder="Full name"
            value={formData.principalName}
            onChange={(e) => updateField('principalName', e.target.value)}
            required
            icon={<User size={18} />}
          />

          <Input
            label="Principal Email"
            type="email"
            placeholder="principal@school.com"
            value={formData.principalEmail}
            onChange={(e) => updateField('principalEmail', e.target.value)}
            required
            icon={<Mail size={18} />}
          />

          <Input
            label="Address"
            placeholder="Street address"
            value={formData.address}
            onChange={(e) => updateField('address', e.target.value)}
            required
            icon={<MapPin size={18} />}
          />

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="City/Town"
              placeholder="City"
              value={formData.city}
              onChange={(e) => updateField('city', e.target.value)}
              required
            />
            <Select
              label="Country"
              options={countries}
              value={formData.country}
              onChange={(e) => updateField('country', e.target.value)}
              required
            />
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <div className="text-center">
            <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Building2 size={40} className="text-amber-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-800">Review & Submit</h2>
            <p className="text-gray-500 text-sm">Your registration will be reviewed</p>
          </div>

          <div className="bg-gray-50 rounded-xl p-5 space-y-3">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-gray-500">School Name</p>
                <p className="font-medium text-gray-800">{formData.schoolName}</p>
              </div>
              <div>
                <p className="text-gray-500">School Email</p>
                <p className="font-medium text-gray-800">{formData.schoolEmail}</p>
              </div>
              <div>
                <p className="text-gray-500">School Type</p>
                <p className="font-medium text-gray-800">{schoolTypes.find(t => t.value === formData.schoolType)?.label}</p>
              </div>
              <div>
                <p className="text-gray-500">Education Level</p>
                <p className="font-medium text-gray-800">{educationLevels.find(l => l.value === formData.educationLevel)?.label}</p>
              </div>
              <div>
                <p className="text-gray-500">Principal</p>
                <p className="font-medium text-gray-800">{formData.principalName}</p>
              </div>
              <div>
                <p className="text-gray-500">Location</p>
                <p className="font-medium text-gray-800">{formData.city}, {countries.find(c => c.value === formData.country)?.label}</p>
              </div>
            </div>
          </div>

          <div className="bg-primary-50 border border-primary-200 rounded-xl p-4 text-sm text-primary-700">
            <strong>14-Day Free Trial</strong> - Your registration will be reviewed within 24 hours.
            Contact <a href="mailto:vortiedu@gmail.com" className="underline">vortiedu@gmail.com</a> with questions.
          </div>
        </div>
      )}
    </>
  );

  return (
    <div className="min-h-screen flex">
      {/* Left Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary-600 via-primary-700 to-accent-600 p-12 flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-4">
            <img src="/VortiEdu_logo.png" alt="VortiEdu AI" className="w-14 h-14 bg-white/20 rounded-xl p-2" />
            <div>
              <h1 className="text-2xl font-bold text-white">VortiEdu AI</h1>
              <p className="text-white/70 text-sm">Join the Education Ecosystem</p>
            </div>
          </div>
        </div>

        <div className="relative z-10 space-y-6">
          <h2 className="text-3xl font-bold text-white leading-tight">
            Join VortiEdu AI and Transform Education
          </h2>
          <p className="text-lg text-white/80">
            Whether you're a student, parent, teacher, or school - VortiEdu AI connects you to the future of education.
          </p>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Schools', value: '500+' },
              { label: 'Students', value: '150K+' },
              { label: 'Teachers', value: '12K+' },
              { label: 'Countries', value: '12+' },
            ].map((stat) => (
              <div key={stat.label} className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-white/70 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10">
          <p className="text-white/60 text-sm">Vortiqora Technologies - Nairobi, Kenya</p>
          <p className="text-white/40 text-xs">Contact: 0117499067 | vortiedu@gmail.com</p>
        </div>
      </div>

      {/* Right Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12 bg-gray-50">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-6">
            <img src="/VortiEdu_logo.png" alt="VortiEdu AI" className="w-12 h-12 mx-auto mb-3" />
            <h1 className="text-xl font-bold text-gray-800">VortiEdu AI</h1>
          </div>

          <Card className="p-8 shadow-xl border-0">
            {step > 0 && renderStepIndicator()}

            {error && (
              <div className="flex items-start gap-3 p-4 bg-error-50 border border-error-200 rounded-xl text-error-700 mb-5">
                <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />
                <p className="text-sm">{error}</p>
              </div>
            )}

            {success && (
              <div className="flex items-start gap-3 p-4 bg-success-50 border border-success-200 rounded-xl text-success-700 mb-5">
                <CheckCircle size={18} className="flex-shrink-0 mt-0.5" />
                <p className="text-sm">{success}</p>
              </div>
            )}

            {step === 0 && renderTypeSelection()}
            {step >= 1 && formData.registrationType === 'individual' && renderIndividualRegistration()}
            {step >= 1 && formData.registrationType === 'school' && renderSchoolRegistration()}

            {/* Navigation */}
            {step > 0 && (
              <div className="flex gap-3 mt-6">
                {step > 1 && (
                  <Button variant="ghost" onClick={handleBack} disabled={loading}>
                    <ChevronLeft size={16} /> Back
                  </Button>
                )}
                <div className="flex-1">
                  {step < 3 ? (
                    <Button onClick={handleNext} fullWidth disabled={loading}>
                      Continue <ChevronRight size={16} />
                    </Button>
                  ) : (
                    <Button onClick={handleSubmit} fullWidth loading={loading}>
                      {loading ? 'Creating Account...' : formData.registrationType === 'school' ? 'Submit Registration' : 'Create Account'}
                    </Button>
                  )}
                </div>
              </div>
            )}

            {step === 0 && (
              <p className="text-center text-sm text-gray-500 mt-4">
                Already have an account?{' '}
                <Link to="/login" className="text-primary-600 hover:text-primary-700 font-semibold">
                  Sign In
                </Link>
              </p>
            )}
          </Card>

          {step > 0 && (
            <p className="text-center text-sm text-gray-500 mt-6">
              Already have an account?{' '}
              <Link to="/login" className="text-primary-600 hover:text-primary-700 font-semibold">
                Sign In
              </Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
