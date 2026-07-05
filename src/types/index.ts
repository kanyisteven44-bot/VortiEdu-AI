export type UserRole = 'super_admin' | 'school_admin' | 'teacher' | 'student' | 'parent' | 'accountant' | 'attachment_student' | 'job_applicant';

export type SubscriptionStatus = 'trial' | 'active' | 'suspended' | 'cancelled';

export type SchoolType = 'primary' | 'secondary' | 'college' | 'university' | 'technical' | 'international';

export type EducationLevel = 'pre_primary' | 'primary' | 'junior_secondary' | 'senior_secondary' | 'tertiary';

export type Gender = 'male' | 'female' | 'other';

export type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused';

export type PaymentMethod = 'mpesa' | 'card' | 'bank_transfer' | 'cash' | 'mobile_money';

export interface User {
  id: string;
  auth_user_id: string | null;
  school_id: string | null;
  email: string;
  phone?: string;
  first_name: string;
  last_name: string;
  role: UserRole;
  avatar_url?: string;
  is_active: boolean;
  is_verified: boolean;
  last_login_at?: string;
  preferences?: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

export interface School {
  id: string;
  name: string;
  slug?: string;
  logo_url?: string;
  email: string;
  phone: string;
  website?: string;
  address: string;
  city: string;
  country_id?: string;
  school_type: SchoolType;
  education_level: EducationLevel;
  curriculum_type: string;
  principal_name?: string;
  principal_email?: string;
  principal_phone?: string;
  subscription_plan_id?: string;
  subscription_status: SubscriptionStatus;
  subscription_start_date?: string;
  subscription_end_date?: string;
  trial_ends_at?: string;
  total_students: number;
  total_teachers: number;
  total_classes: number;
  is_active: boolean;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
}

export interface Student {
  id: string;
  user_id?: string;
  school_id: string;
  admission_number: string;
  first_name: string;
  last_name: string;
  email?: string;
  phone?: string;
  gender?: Gender;
  date_of_birth: string;
  address?: string;
  class_id?: string;
  stream?: string;
  admission_date: string;
  status: string;
  photo_url?: string;
  medical_info?: Record<string, unknown>;
  guardian_contacts?: GuardianContact[];
  created_at: string;
  updated_at: string;
}

export interface GuardianContact {
  name: string;
  relationship: string;
  phone: string;
  email?: string;
}

export interface Teacher {
  id: string;
  user_id: string;
  school_id: string;
  employee_id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  gender?: Gender;
  date_of_birth?: string;
  address?: string;
  qualification?: string;
  specialization?: string;
  department_id?: string;
  subjects?: string[];
  classes?: string[];
  is_class_teacher?: boolean;
  class_teacher_of?: string;
  hire_date?: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface Parent {
  id: string;
  user_id: string;
  school_id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  alternate_phone?: string;
  address?: string;
  occupation?: string;
  relationship: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface Class {
  id: string;
  school_id: string;
  name: string;
  grade_level: string;
  stream?: string;
  capacity: number;
  class_teacher_id?: string;
  academic_year_id?: string;
  curriculum: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface Subject {
  id: string;
  school_id: string;
  name: string;
  code: string;
  category?: string;
  is_compulsory: boolean;
  has_practical: boolean;
  max_marks: number;
  pass_marks: number;
  description?: string;
  created_at: string;
}

export interface AcademicYear {
  id: string;
  school_id: string;
  name: string;
  start_date: string;
  end_date: string;
  is_current: boolean;
  created_at: string;
}

export interface Term {
  id: string;
  school_id: string;
  academic_year_id: string;
  name: string;
  term_number: number;
  start_date: string;
  end_date: string;
  is_current: boolean;
  created_at: string;
}

export interface Attendance {
  id: string;
  school_id: string;
  student_id: string;
  class_id: string;
  date: string;
  status: AttendanceStatus;
  remarks?: string;
  marked_by?: string;
  marked_at: string;
  created_at: string;
}

export interface Assignment {
  id: string;
  school_id: string;
  class_id: string;
  subject_id: string;
  teacher_id: string;
  title: string;
  description?: string;
  assignment_type: string;
  max_marks: number;
  due_date: string;
  attachments?: Attachment[];
  status: string;
  created_at: string;
  updated_at: string;
}

export interface Attachment {
  name: string;
  url: string;
  type: string;
  size?: number;
}

export interface ExamResult {
  id: string;
  school_id: string;
  exam_id: string;
  student_id: string;
  subject_id: string;
  class_id: string;
  marks_obtained: number;
  max_marks: number;
  grade?: string;
  remarks?: string;
  entered_by?: string;
  created_at: string;
  updated_at: string;
}

export interface Examination {
  id: string;
  school_id: string;
  name: string;
  exam_type: string;
  term_id?: string;
  academic_year_id: string;
  start_date: string;
  end_date: string;
  total_marks: number;
  description?: string;
  status: string;
  created_at: string;
}

export interface FeeStructure {
  id: string;
  school_id: string;
  class_id?: string;
  name: string;
  term_id?: string;
  academic_year_id: string;
  tuition_fee: number;
  boarding_fee?: number;
  transport_fee?: number;
  library_fee?: number;
  lab_fee?: number;
  sports_fee?: number;
  other_fees?: Record<string, number>;
  total_fee: number;
  due_date?: string;
  status: string;
  created_at: string;
}

export interface Invoice {
  id: string;
  school_id: string;
  student_id: string;
  invoice_number: string;
  fee_structure_id?: string;
  term_id?: string;
  academic_year_id?: string;
  amount: number;
  amount_paid: number;
  balance: number;
  due_date: string;
  status: string;
  payment_method?: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface FeePayment {
  id: string;
  school_id: string;
  invoice_id: string;
  student_id: string;
  receipt_number: string;
  amount: number;
  payment_method: PaymentMethod;
  payment_reference?: string;
  mpesa_transaction_id?: string;
  paid_by?: string;
  phone_number?: string;
  received_by?: string;
  payment_date: string;
  notes?: string;
  status: string;
  created_at: string;
}

export interface Announcement {
  id: string;
  school_id: string;
  title: string;
  content: string;
  announcement_type: string;
  target_audience: string[];
  priority: string;
  created_by?: string;
  publish_date: string;
  expiry_date?: string;
  attachments?: Attachment[];
  status: string;
  created_at: string;
}

export interface Notification {
  id: string;
  school_id?: string;
  user_id: string;
  title: string;
  message: string;
  notification_type: string;
  reference_type?: string;
  reference_id?: string;
  is_read: boolean;
  created_at: string;
}

export interface Timetable {
  id: string;
  school_id: string;
  class_id: string;
  subject_id: string;
  teacher_id?: string;
  day_of_week: number;
  start_time: string;
  end_time: string;
  room?: string;
  is_active: boolean;
  created_at: string;
}

export interface StudentPerformancePrediction {
  id: string;
  school_id: string;
  student_id: string;
  prediction_type: string;
  predicted_score?: number;
  risk_level?: 'low' | 'medium' | 'high' | 'critical';
  factors?: Record<string, unknown>;
  recommendations?: string[];
  prediction_date: string;
  created_at: string;
}

export interface DashboardStats {
  totalStudents?: number;
  totalTeachers?: number;
  totalClasses?: number;
  totalSchools?: number;
  attendanceRate?: number;
  feeCollectionRate?: number;
  averagePerformance?: number;
  pendingPayments?: number;
  activeAnnouncements?: number;
  unreadNotifications?: number;
}

export interface ChartData {
  name: string;
  value: number;
  count?: number;
  percentage?: number;
  color?: string;
}

export interface TrendData {
  date: string;
  value: number;
  previousValue?: number;
}
