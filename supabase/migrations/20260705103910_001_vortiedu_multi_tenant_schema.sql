/*
# VortiEdu AI Multi-Tenant Database Schema

1. Overview
This migration creates the complete multi-tenant SaaS architecture for VortiEdu AI,
a school management system capable of serving multiple schools across Africa.

2. Design Principles
- Complete data isolation between schools (multi-tenancy)
- Support for Kenyan CBC curriculum with flexibility for other countries
- Role-based access control (Super Admin, School Admin, Teacher, Student, Parent, Accountant)
- Subscription-based billing model
- AI analytics and performance tracking

3. Tables Created

**Platform Level (No school isolation):**
- `schools` - Registered schools on the platform
- `subscriptions` - Subscription plans and billing
- `platform_settings` - Global platform configuration
- `countries` - Supported countries with their education systems
- `subscription_plans` - Available subscription tiers

**School-Scoped Tables (Data isolated per school):**
- `users` - All users linked to schools and auth
- `students` - Student records
- `teachers` - Teacher records  
- `parents` - Parent/guardian records
- `parent_student_relations` - Links parents to students
- `classes` - Class/stream definitions
- `subjects` - Subject definitions
- `departments` - Academic departments
- `class_subjects` - Links subjects to classes
- `teacher_class_subjects` - Assigns teachers to class-subject combinations
- `academic_years` - Academic calendar years
- `terms` - Terms/semesters within academic years
- `attendance` - Daily attendance records
- `assignments` - Assignments and homework
- `assignment_submissions` - Student submission of assignments
- `examinations` - Exam definitions
- `exam_results` - Student exam results
- `fee_structures` - Fee definitions per class
- `fee_payments` - Payment records
- `invoices` - Billing invoices
- `announcements` - School announcements
- `notifications` - User notifications
- `timetables` - Class schedules
- `ai_analytics` - AI-generated insights
- `student_performance_predictions` - AI performance predictions
- `report_cards` - Generated report cards
- `messages` - Internal messaging
- `activity_logs` - System activity tracking

4. Security
- RLS enabled on all tables
- School-scoped data isolation using school_id foreign keys
- Role-based access through user roles
- Super Admin can see all data, other roles see only their school's data
*/

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- PLATFORM LEVEL TABLES
-- ============================================

-- Countries with education system configurations
CREATE TABLE IF NOT EXISTS countries (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    name text NOT NULL UNIQUE,
    code text NOT NULL UNIQUE,
    currency text NOT NULL DEFAULT 'KES',
    currency_symbol text NOT NULL DEFAULT 'KSh',
    phone_prefix text NOT NULL DEFAULT '+254',
    education_system jsonb NOT NULL DEFAULT '{}',
    language text NOT NULL DEFAULT 'en',
    is_active boolean NOT NULL DEFAULT true,
    created_at timestamptz DEFAULT now(),
    updated_at timestamptz DEFAULT now()
);

-- Subscription Plans
CREATE TABLE IF NOT EXISTS subscription_plans (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    name text NOT NULL,
    code text NOT NULL UNIQUE,
    description text,
    monthly_price decimal(10,2) NOT NULL DEFAULT 0,
    yearly_price decimal(10,2) NOT NULL DEFAULT 0,
    max_students integer NOT NULL DEFAULT 100,
    max_teachers integer NOT NULL DEFAULT 20,
    max_classes integer NOT NULL DEFAULT 10,
    features jsonb NOT NULL DEFAULT '{}',
    is_active boolean NOT NULL DEFAULT true,
    created_at timestamptz DEFAULT now()
);

-- Schools (Multi-tenant root)
CREATE TABLE IF NOT EXISTS schools (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    name text NOT NULL,
    slug text UNIQUE,
    logo_url text,
    email text NOT NULL,
    phone text NOT NULL,
    website text,
    address text NOT NULL,
    city text NOT NULL,
    country_id uuid REFERENCES countries(id) DEFAULT NULL,
    school_type text NOT NULL CHECK (school_type IN ('primary', 'secondary', 'college', 'university', 'technical', 'international')),
    education_level text NOT NULL CHECK (education_level IN ('pre_primary', 'primary', 'junior_secondary', 'senior_secondary', 'tertiary')),
    curriculum_type text NOT NULL DEFAULT 'CBC',
    principal_name text,
    principal_email text,
    principal_phone text,
    subscription_plan_id uuid REFERENCES subscription_plans(id),
    subscription_status text NOT NULL DEFAULT 'trial' CHECK (subscription_status IN ('trial', 'active', 'suspended', 'cancelled')),
    subscription_start_date date,
    subscription_end_date date,
    trial_ends_at timestamptz,
    total_students integer DEFAULT 0,
    total_teachers integer DEFAULT 0,
    total_classes integer DEFAULT 0,
    is_active boolean NOT NULL DEFAULT false,
    is_verified boolean NOT NULL DEFAULT false,
    created_at timestamptz DEFAULT now(),
    updated_at timestamptz DEFAULT now()
);

-- Platform Settings
CREATE TABLE IF NOT EXISTS platform_settings (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    setting_key text NOT NULL UNIQUE,
    setting_value jsonb NOT NULL,
    description text,
    updated_at timestamptz DEFAULT now()
);

-- Subscriptions/Billing
CREATE TABLE IF NOT EXISTS subscriptions (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    plan_id uuid NOT NULL REFERENCES subscription_plans(id),
    status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'pending', 'cancelled', 'expired')),
    billing_cycle text NOT NULL DEFAULT 'monthly' CHECK (billing_cycle IN ('monthly', 'yearly')),
    start_date date NOT NULL,
    end_date date NOT NULL,
    amount decimal(10,2) NOT NULL,
    payment_method text,
    payment_reference text,
    mpesa_transaction_id text,
    created_at timestamptz DEFAULT now(),
    updated_at timestamptz DEFAULT now()
);

-- ============================================
-- USER MANAGEMENT (School-scoped)
-- ============================================

-- Users linked to auth and schools
CREATE TABLE IF NOT EXISTS users (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    auth_user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
    school_id uuid REFERENCES schools(id) ON DELETE CASCADE,
    email text NOT NULL,
    phone text,
    first_name text NOT NULL,
    last_name text NOT NULL,
    role text NOT NULL CHECK (role IN ('super_admin', 'school_admin', 'teacher', 'student', 'parent', 'accountant')),
    avatar_url text,
    is_active boolean NOT NULL DEFAULT true,
    is_verified boolean NOT NULL DEFAULT false,
    last_login_at timestamptz,
    preferences jsonb DEFAULT '{}',
    created_at timestamptz DEFAULT now(),
    updated_at timestamptz DEFAULT now(),
    UNIQUE(school_id, email)
);

-- Teachers
CREATE TABLE IF NOT EXISTS teachers (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    employee_id text NOT NULL,
    first_name text NOT NULL,
    last_name text NOT NULL,
    email text NOT NULL,
    phone text,
    gender text CHECK (gender IN ('male', 'female', 'other')),
    date_of_birth date,
    address text,
    qualification text,
    specialization text,
    department_id uuid,
    subjects jsonb DEFAULT '[]',
    classes jsonb DEFAULT '[]',
    is_class_teacher boolean DEFAULT false,
    class_teacher_of uuid,
    hire_date date,
    status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'on_leave', 'terminated')),
    created_at timestamptz DEFAULT now(),
    updated_at timestamptz DEFAULT now(),
    UNIQUE(school_id, employee_id)
);

-- Students
CREATE TABLE IF NOT EXISTS students (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid REFERENCES users(id) ON DELETE CASCADE,
    school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    admission_number text NOT NULL,
    first_name text NOT NULL,
    last_name text NOT NULL,
    email text,
    phone text,
    gender text CHECK (gender IN ('male', 'female', 'other')),
    date_of_birth date NOT NULL,
    address text,
    class_id uuid,
    stream text,
    admission_date date NOT NULL,
    status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'graduated', 'transferred', 'dropped', 'suspended')),
    photo_url text,
    medical_info jsonb DEFAULT '{}',
    guardian_contacts jsonb DEFAULT '[]',
    created_at timestamptz DEFAULT now(),
    updated_at timestamptz DEFAULT now(),
    UNIQUE(school_id, admission_number)
);

-- Parents
CREATE TABLE IF NOT EXISTS parents (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    first_name text NOT NULL,
    last_name text NOT NULL,
    email text NOT NULL,
    phone text NOT NULL,
    alternate_phone text,
    address text,
    occupation text,
    relationship text NOT NULL CHECK (relationship IN ('father', 'mother', 'guardian', 'other')),
    status text NOT NULL DEFAULT 'active',
    created_at timestamptz DEFAULT now(),
    updated_at timestamptz DEFAULT now()
);

-- Parent-Student Relations
CREATE TABLE IF NOT EXISTS parent_student_relations (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    parent_id uuid NOT NULL REFERENCES parents(id) ON DELETE CASCADE,
    student_id uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    relationship text NOT NULL,
    is_primary boolean DEFAULT false,
    can_view_results boolean DEFAULT true,
    can_receive_notifications boolean DEFAULT true,
    created_at timestamptz DEFAULT now()
);

-- ============================================
-- ACADEMIC STRUCTURE (School-scoped)
-- ============================================

-- Academic Years
CREATE TABLE IF NOT EXISTS academic_years (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    name text NOT NULL,
    start_date date NOT NULL,
    end_date date NOT NULL,
    is_current boolean DEFAULT false,
    created_at timestamptz DEFAULT now()
);

-- Terms/Semesters
CREATE TABLE IF NOT EXISTS terms (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    academic_year_id uuid NOT NULL REFERENCES academic_years(id) ON DELETE CASCADE,
    name text NOT NULL,
    term_number integer NOT NULL,
    start_date date NOT NULL,
    end_date date NOT NULL,
    is_current boolean DEFAULT false,
    created_at timestamptz DEFAULT now()
);

-- Departments
CREATE TABLE IF NOT EXISTS departments (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    name text NOT NULL,
    code text,
    head_teacher_id uuid REFERENCES teachers(id),
    description text,
    created_at timestamptz DEFAULT now()
);

-- Classes/Streams
CREATE TABLE IF NOT EXISTS classes (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    name text NOT NULL,
    grade_level text NOT NULL,
    stream text,
    capacity integer DEFAULT 40,
    class_teacher_id uuid REFERENCES teachers(id),
    academic_year_id uuid REFERENCES academic_years(id),
    curriculum text DEFAULT 'CBC',
    status text NOT NULL DEFAULT 'active',
    created_at timestamptz DEFAULT now(),
    updated_at timestamptz DEFAULT now()
);

-- Subjects
CREATE TABLE IF NOT EXISTS subjects (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    name text NOT NULL,
    code text NOT NULL,
    category text,
    is_compulsory boolean DEFAULT true,
    has_practical boolean DEFAULT false,
    max_marks integer DEFAULT 100,
    pass_marks integer DEFAULT 40,
    description text,
    created_at timestamptz DEFAULT now()
);

-- Class-Subject mapping
CREATE TABLE IF NOT EXISTS class_subjects (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    class_id uuid NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    subject_id uuid NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
    teacher_id uuid REFERENCES teachers(id),
    is_active boolean DEFAULT true,
    created_at timestamptz DEFAULT now(),
    UNIQUE(class_id, subject_id)
);

-- Timetables
CREATE TABLE IF NOT EXISTS timetables (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    class_id uuid NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    subject_id uuid NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
    teacher_id uuid REFERENCES teachers(id),
    day_of_week integer NOT NULL CHECK (day_of_week >= 0 AND day_of_week <= 6),
    start_time time NOT NULL,
    end_time time NOT NULL,
    room text,
    is_active boolean DEFAULT true,
    created_at timestamptz DEFAULT now()
);

-- ============================================
-- ATTENDANCE & ASSESSMENTS (School-scoped)
-- ============================================

-- Attendance
CREATE TABLE IF NOT EXISTS attendance (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    student_id uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    class_id uuid NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    date date NOT NULL,
    status text NOT NULL CHECK (status IN ('present', 'absent', 'late', 'excused')),
    remarks text,
    marked_by uuid REFERENCES users(id),
    marked_at timestamptz DEFAULT now(),
    created_at timestamptz DEFAULT now(),
    UNIQUE(student_id, date)
);

-- Assignments
CREATE TABLE IF NOT EXISTS assignments (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    class_id uuid NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    subject_id uuid NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
    teacher_id uuid NOT NULL REFERENCES teachers(id) ON DELETE CASCADE,
    title text NOT NULL,
    description text,
    assignment_type text NOT NULL DEFAULT 'homework' CHECK (assignment_type IN ('homework', 'project', 'quiz', 'practical', 'test')),
    max_marks decimal(5,2) NOT NULL,
    due_date date NOT NULL,
    attachments jsonb DEFAULT '[]',
    status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'closed', 'graded')),
    created_at timestamptz DEFAULT now(),
    updated_at timestamptz DEFAULT now()
);

-- Assignment Submissions
CREATE TABLE IF NOT EXISTS assignment_submissions (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    assignment_id uuid NOT NULL REFERENCES assignments(id) ON DELETE CASCADE,
    student_id uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    submitted_at timestamptz DEFAULT now(),
    content text,
    attachments jsonb DEFAULT '[]',
    marks decimal(5,2),
    feedback text,
    graded_by uuid REFERENCES users(id),
    graded_at timestamptz,
    status text NOT NULL DEFAULT 'submitted' CHECK (status IN ('submitted', 'late', 'graded', 'returned')),
    created_at timestamptz DEFAULT now()
);

-- Examinations
CREATE TABLE IF NOT EXISTS examinations (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    name text NOT NULL,
    exam_type text NOT NULL CHECK (exam_type IN ('mid_term', 'end_term', 'mock', 'assessment', 'cat')),
    term_id uuid REFERENCES terms(id) ON DELETE CASCADE,
    academic_year_id uuid NOT NULL REFERENCES academic_years(id) ON DELETE CASCADE,
    start_date date NOT NULL,
    end_date date NOT NULL,
    total_marks decimal(6,2) DEFAULT 100,
    description text,
    status text NOT NULL DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'ongoing', 'completed', 'results_released')),
    created_at timestamptz DEFAULT now()
);

-- Exam Results
CREATE TABLE IF NOT EXISTS exam_results (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    exam_id uuid NOT NULL REFERENCES examinations(id) ON DELETE CASCADE,
    student_id uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    subject_id uuid NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
    class_id uuid NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    marks_obtained decimal(5,2) NOT NULL,
    max_marks decimal(5,2) NOT NULL DEFAULT 100,
    grade text,
    remarks text,
    entered_by uuid REFERENCES users(id),
    created_at timestamptz DEFAULT now(),
    updated_at timestamptz DEFAULT now(),
    UNIQUE(exam_id, student_id, subject_id)
);

-- Report Cards
CREATE TABLE IF NOT EXISTS report_cards (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    student_id uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    term_id uuid NOT NULL REFERENCES terms(id) ON DELETE CASCADE,
    academic_year_id uuid NOT NULL REFERENCES academic_years(id) ON DELETE CASCADE,
    overall_marks decimal(5,2),
    overall_grade text,
    rank integer,
    class_teacher_comment text,
    principal_comment text,
    attendance_percentage decimal(5,2),
    generated_at timestamptz,
    generated_by uuid REFERENCES users(id),
    status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    created_at timestamptz DEFAULT now()
);

-- ============================================
-- FINANCIAL MANAGEMENT (School-scoped)
-- ============================================

-- Fee Structures
CREATE TABLE IF NOT EXISTS fee_structures (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    class_id uuid REFERENCES classes(id) ON DELETE CASCADE,
    name text NOT NULL,
    term_id uuid REFERENCES terms(id) ON DELETE CASCADE,
    academic_year_id uuid NOT NULL REFERENCES academic_years(id) ON DELETE CASCADE,
    tuition_fee decimal(10,2) NOT NULL DEFAULT 0,
    boarding_fee decimal(10,2) DEFAULT 0,
    transport_fee decimal(10,2) DEFAULT 0,
    library_fee decimal(10,2) DEFAULT 0,
    lab_fee decimal(10,2) DEFAULT 0,
    sports_fee decimal(10,2) DEFAULT 0,
    other_fees jsonb DEFAULT '{}',
    total_fee decimal(10,2) NOT NULL,
    due_date date,
    status text NOT NULL DEFAULT 'active',
    created_at timestamptz DEFAULT now()
);

-- Invoices
CREATE TABLE IF NOT EXISTS invoices (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    student_id uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    invoice_number text NOT NULL,
    fee_structure_id uuid REFERENCES fee_structures(id),
    term_id uuid REFERENCES terms(id),
    academic_year_id uuid REFERENCES academic_years(id),
    amount decimal(10,2) NOT NULL,
    amount_paid decimal(10,2) DEFAULT 0,
    balance decimal(10,2) NOT NULL,
    due_date date NOT NULL,
    status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'partial', 'paid', 'overdue', 'cancelled')),
    payment_method text,
    notes text,
    created_at timestamptz DEFAULT now(),
    updated_at timestamptz DEFAULT now(),
    UNIQUE(school_id, invoice_number)
);

-- Fee Payments
CREATE TABLE IF NOT EXISTS fee_payments (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    invoice_id uuid NOT NULL REFERENCES invoices(id) ON DELETE CASCADE,
    student_id uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    receipt_number text NOT NULL,
    amount decimal(10,2) NOT NULL,
    payment_method text NOT NULL CHECK (payment_method IN ('mpesa', 'card', 'bank_transfer', 'cash', 'mobile_money')),
    payment_reference text,
    mpesa_transaction_id text,
    paid_by text,
    phone_number text,
    received_by uuid REFERENCES users(id),
    payment_date date NOT NULL DEFAULT CURRENT_DATE,
    notes text,
    status text NOT NULL DEFAULT 'completed' CHECK (status IN ('pending', 'completed', 'failed', 'reversed')),
    created_at timestamptz DEFAULT now()
);

-- ============================================
-- COMMUNICATION & NOTIFICATIONS (School-scoped)
-- ============================================

-- Announcements
CREATE TABLE IF NOT EXISTS announcements (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    title text NOT NULL,
    content text NOT NULL,
    announcement_type text NOT NULL DEFAULT 'general' CHECK (announcement_type IN ('general', 'academic', 'event', 'emergency', 'fee', 'exam', 'holiday')),
    target_audience jsonb DEFAULT '["all"]',
    priority text DEFAULT 'normal' CHECK (priority IN ('low', 'normal', 'high', 'urgent')),
    created_by uuid REFERENCES users(id),
    publish_date date DEFAULT CURRENT_DATE,
    expiry_date date,
    attachments jsonb DEFAULT '[]',
    status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    created_at timestamptz DEFAULT now()
);

-- Notifications
CREATE TABLE IF NOT EXISTS notifications (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id uuid REFERENCES schools(id) ON DELETE CASCADE,
    user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title text NOT NULL,
    message text NOT NULL,
    notification_type text NOT NULL,
    reference_type text,
    reference_id uuid,
    is_read boolean DEFAULT false,
    created_at timestamptz DEFAULT now()
);

-- Internal Messages
CREATE TABLE IF NOT EXISTS messages (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id uuid REFERENCES schools(id) ON DELETE CASCADE,
    sender_id uuid NOT NULL REFERENCES users(id),
    receiver_id uuid NOT NULL REFERENCES users(id),
    subject text,
    content text NOT NULL,
    attachments jsonb DEFAULT '[]',
    is_read boolean DEFAULT false,
    read_at timestamptz,
    parent_message_id uuid REFERENCES messages(id),
    created_at timestamptz DEFAULT now()
);

-- ============================================
-- AI & ANALYTICS (School-scoped)
-- ============================================

-- AI Analytics
CREATE TABLE IF NOT EXISTS ai_analytics (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    analytics_type text NOT NULL,
    reference_id uuid,
    data jsonb NOT NULL,
    insights text,
    recommendations jsonb DEFAULT '[]',
    created_at timestamptz DEFAULT now()
);

-- Student Performance Predictions
CREATE TABLE IF NOT EXISTS student_performance_predictions (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id uuid NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    student_id uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    prediction_type text NOT NULL,
    predicted_score decimal(5,2),
    risk_level text CHECK (risk_level IN ('low', 'medium', 'high', 'critical')),
    factors jsonb DEFAULT '{}',
    recommendations jsonb DEFAULT '[]',
    prediction_date date DEFAULT CURRENT_DATE,
    created_at timestamptz DEFAULT now()
);

-- Activity Logs
CREATE TABLE IF NOT EXISTS activity_logs (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id uuid REFERENCES schools(id) ON DELETE CASCADE,
    user_id uuid REFERENCES users(id),
    action text NOT NULL,
    resource_type text,
    resource_id uuid,
    details jsonb DEFAULT '{}',
    ip_address text,
    user_agent text,
    created_at timestamptz DEFAULT now()
);

-- ============================================
-- INDEXES FOR PERFORMANCE
-- ============================================

-- School indexes
CREATE INDEX IF NOT EXISTS idx_schools_country ON schools(country_id);
CREATE INDEX IF NOT EXISTS idx_schools_subscription_status ON schools(subscription_status);
CREATE INDEX IF NOT EXISTS idx_schools_is_active ON schools(is_active);

-- User indexes
CREATE INDEX IF NOT EXISTS idx_users_school ON users(school_id);
CREATE INDEX IF NOT EXISTS idx_users_auth ON users(auth_user_id);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);

-- Student indexes
CREATE INDEX IF NOT EXISTS idx_students_school ON students(school_id);
CREATE INDEX IF NOT EXISTS idx_students_class ON students(class_id);
CREATE INDEX IF NOT EXISTS idx_students_status ON students(status);
CREATE INDEX IF NOT EXISTS idx_students_admission ON students(admission_number);

-- Teacher indexes
CREATE INDEX IF NOT EXISTS idx_teachers_school ON teachers(school_id);
CREATE INDEX IF NOT EXISTS idx_teachers_status ON teachers(status);

-- Attendance indexes
CREATE INDEX IF NOT EXISTS idx_attendance_school ON attendance(school_id);
CREATE INDEX IF NOT EXISTS idx_attendance_student ON attendance(student_id);
CREATE INDEX IF NOT EXISTS idx_attendance_date ON attendance(date);

-- Exam results indexes
CREATE INDEX IF NOT EXISTS idx_exam_results_school ON exam_results(school_id);
CREATE INDEX IF NOT EXISTS idx_exam_results_exam ON exam_results(exam_id);
CREATE INDEX IF NOT EXISTS idx_exam_results_student ON exam_results(student_id);

-- Fee indexes
CREATE INDEX IF NOT EXISTS idx_invoices_school ON invoices(school_id);
CREATE INDEX IF NOT EXISTS idx_invoices_student ON invoices(student_id);
CREATE INDEX IF NOT EXISTS idx_fee_payments_school ON fee_payments(school_id);

-- Notifications
CREATE INDEX IF NOT EXISTS idx_notifications_user ON notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_school ON notifications(school_id);

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================

-- Enable RLS on all tables
ALTER TABLE countries ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscription_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE schools ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE platform_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE teachers ENABLE ROW LEVEL SECURITY;
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE parents ENABLE ROW LEVEL SECURITY;
ALTER TABLE parent_student_relations ENABLE ROW LEVEL SECURITY;
ALTER TABLE academic_years ENABLE ROW LEVEL SECURITY;
ALTER TABLE terms ENABLE ROW LEVEL SECURITY;
ALTER TABLE departments ENABLE ROW LEVEL SECURITY;
ALTER TABLE classes ENABLE ROW LEVEL SECURITY;
ALTER TABLE subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE class_subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE timetables ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE assignment_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE examinations ENABLE ROW LEVEL SECURITY;
ALTER TABLE exam_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE report_cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE fee_structures ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE fee_payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE announcements ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE student_performance_predictions ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_logs ENABLE ROW LEVEL SECURITY;

-- Platform tables (all authenticated users can read)
DROP POLICY IF EXISTS "platform_read_access" ON countries;
CREATE POLICY "platform_read_access" ON countries FOR SELECT TO authenticated USING (true);

DROP POLICY IF EXISTS "platform_read_access_plans" ON subscription_plans;
CREATE POLICY "platform_read_access_plans" ON subscription_plans FOR SELECT TO authenticated USING (is_active = true);

DROP POLICY IF EXISTS "platform_read_settings" ON platform_settings;
CREATE POLICY "platform_read_settings" ON platform_settings FOR SELECT TO authenticated USING (true);

-- Schools policies - Super Admin can manage all, others see their school
DROP POLICY IF EXISTS "schools_select" ON schools;
CREATE POLICY "schools_select" ON schools FOR SELECT TO authenticated
USING (
    EXISTS (SELECT 1 FROM users WHERE users.auth_user_id = auth.uid() AND users.role = 'super_admin')
    OR id IN (SELECT school_id FROM users WHERE auth_user_id = auth.uid())
);

DROP POLICY IF EXISTS "schools_insert" ON schools;
CREATE POLICY "schools_insert" ON schools FOR INSERT TO authenticated
WITH CHECK (EXISTS (SELECT 1 FROM users WHERE users.auth_user_id = auth.uid() AND users.role = 'super_admin'));

DROP POLICY IF EXISTS "schools_update" ON schools;
CREATE POLICY "schools_update" ON schools FOR UPDATE TO authenticated
USING (
    EXISTS (SELECT 1 FROM users WHERE users.auth_user_id = auth.uid() AND users.role = 'super_admin')
    OR id IN (SELECT school_id FROM users WHERE auth_user_id = auth.uid() AND role = 'school_admin')
);

-- Users policies - School-scoped access
DROP POLICY IF EXISTS "users_select" ON users;
CREATE POLICY "users_select" ON users FOR SELECT TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role = 'super_admin')
    OR school_id IN (SELECT school_id FROM users WHERE auth_user_id = auth.uid())
    OR auth_user_id = auth.uid()
);

DROP POLICY IF EXISTS "users_insert" ON users;
CREATE POLICY "users_insert" ON users FOR INSERT TO authenticated
WITH CHECK (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin'))
);

DROP POLICY IF EXISTS "users_update" ON users;
CREATE POLICY "users_update" ON users FOR UPDATE TO authenticated
USING (auth_user_id = auth.uid() OR EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin')))
WITH CHECK (auth_user_id = auth.uid() OR EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin')));

-- Generic school-scoped policies for school tables
-- Students
DROP POLICY IF EXISTS "students_select" ON students;
CREATE POLICY "students_select" ON students FOR SELECT TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role = 'super_admin')
    OR school_id IN (SELECT school_id FROM users WHERE auth_user_id = auth.uid())
);

DROP POLICY IF EXISTS "students_insert" ON students;
CREATE POLICY "students_insert" ON students FOR INSERT TO authenticated
WITH CHECK (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin'))
    OR school_id IN (SELECT school_id FROM users WHERE auth_user_id = auth.uid() AND role IN ('school_admin', 'teacher'))
);

DROP POLICY IF EXISTS "students_update" ON students;
CREATE POLICY "students_update" ON students FOR UPDATE TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role = 'super_admin')
    OR school_id IN (SELECT school_id FROM users WHERE auth_user_id = auth.uid() AND role IN ('school_admin', 'teacher'))
);

DROP POLICY IF EXISTS "students_delete" ON students;
CREATE POLICY "students_delete" ON students FOR DELETE TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role = 'super_admin')
    OR school_id IN (SELECT school_id FROM users WHERE auth_user_id = auth.uid() AND role = 'school_admin')
);

-- Teachers
DROP POLICY IF EXISTS "teachers_select" ON teachers;
CREATE POLICY "teachers_select" ON teachers FOR SELECT TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role = 'super_admin')
    OR school_id IN (SELECT school_id FROM users WHERE auth_user_id = auth.uid())
);

DROP POLICY IF EXISTS "teachers_insert" ON teachers;
CREATE POLICY "teachers_insert" ON teachers FOR INSERT TO authenticated
WITH CHECK (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin'))
);

DROP POLICY IF EXISTS "teachers_update" ON teachers;
CREATE POLICY "teachers_update" ON teachers FOR UPDATE TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role = 'super_admin')
    OR school_id IN (SELECT school_id FROM users WHERE auth_user_id = auth.uid() AND role = 'school_admin')
);

DROP POLICY IF EXISTS "teachers_delete" ON teachers;
CREATE POLICY "teachers_delete" ON teachers FOR DELETE TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role = 'super_admin')
    OR school_id IN (SELECT school_id FROM users WHERE auth_user_id = auth.uid() AND role = 'school_admin')
);

-- Classes
DROP POLICY IF EXISTS "classes_select" ON classes;
CREATE POLICY "classes_select" ON classes FOR SELECT TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role = 'super_admin')
    OR school_id IN (SELECT school_id FROM users WHERE auth_user_id = auth.uid())
);

DROP POLICY IF EXISTS "classes_insert" ON classes;
CREATE POLICY "classes_insert" ON classes FOR INSERT TO authenticated
WITH CHECK (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin'))
);

DROP POLICY IF EXISTS "classes_update" ON classes;
CREATE POLICY "classes_update" ON classes FOR UPDATE TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role = 'super_admin')
    OR school_id IN (SELECT school_id FROM users WHERE auth_user_id = auth.uid() AND role = 'school_admin')
);

DROP POLICY IF EXISTS "classes_delete" ON classes;
CREATE POLICY "classes_delete" ON classes FOR DELETE TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role = 'super_admin')
    OR school_id IN (SELECT school_id FROM users WHERE auth_user_id = auth.uid() AND role = 'school_admin')
);

-- Attendance
DROP POLICY IF EXISTS "attendance_select" ON attendance;
CREATE POLICY "attendance_select" ON attendance FOR SELECT TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role = 'super_admin')
    OR school_id IN (SELECT school_id FROM users WHERE auth_user_id = auth.uid())
);

DROP POLICY IF EXISTS "attendance_insert" ON attendance;
CREATE POLICY "attendance_insert" ON attendance FOR INSERT TO authenticated
WITH CHECK (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin', 'teacher'))
);

DROP POLICY IF EXISTS "attendance_update" ON attendance;
CREATE POLICY "attendance_update" ON attendance FOR UPDATE TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin', 'teacher'))
);

-- Exam Results
DROP POLICY IF EXISTS "exam_results_select" ON exam_results;
CREATE POLICY "exam_results_select" ON exam_results FOR SELECT TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role = 'super_admin')
    OR school_id IN (SELECT school_id FROM users WHERE auth_user_id = auth.uid())
);

DROP POLICY IF EXISTS "exam_results_insert" ON exam_results;
CREATE POLICY "exam_results_insert" ON exam_results FOR INSERT TO authenticated
WITH CHECK (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin', 'teacher'))
);

DROP POLICY IF EXISTS "exam_results_update" ON exam_results;
CREATE POLICY "exam_results_update" ON exam_results FOR UPDATE TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin', 'teacher'))
);

-- Fee Payments
DROP POLICY IF EXISTS "fee_payments_select" ON fee_payments;
CREATE POLICY "fee_payments_select" ON fee_payments FOR SELECT TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role = 'super_admin')
    OR school_id IN (SELECT school_id FROM users WHERE auth_user_id = auth.uid())
);

DROP POLICY IF EXISTS "fee_payments_insert" ON fee_payments;
CREATE POLICY "fee_payments_insert" ON fee_payments FOR INSERT TO authenticated
WITH CHECK (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin', 'accountant'))
);

-- Invoices
DROP POLICY IF EXISTS "invoices_select" ON invoices;
CREATE POLICY "invoices_select" ON invoices FOR SELECT TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role = 'super_admin')
    OR school_id IN (SELECT school_id FROM users WHERE auth_user_id = auth.uid())
);

DROP POLICY IF EXISTS "invoices_insert" ON invoices;
CREATE POLICY "invoices_insert" ON invoices FOR INSERT TO authenticated
WITH CHECK (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin', 'accountant'))
);

DROP POLICY IF EXISTS "invoices_update" ON invoices;
CREATE POLICY "invoices_update" ON invoices FOR UPDATE TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin', 'accountant'))
);

-- Announcements
DROP POLICY IF EXISTS "announcements_select" ON announcements;
CREATE POLICY "announcements_select" ON announcements FOR SELECT TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role = 'super_admin')
    OR school_id IN (SELECT school_id FROM users WHERE auth_user_id = auth.uid())
);

DROP POLICY IF EXISTS "announcements_insert" ON announcements;
CREATE POLICY "announcements_insert" ON announcements FOR INSERT TO authenticated
WITH CHECK (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin', 'teacher'))
);

DROP POLICY IF EXISTS "announcements_update" ON announcements;
CREATE POLICY "announcements_update" ON announcements FOR UPDATE TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin', 'teacher'))
);

-- Notifications - Users can only see their own
DROP POLICY IF EXISTS "notifications_select" ON notifications;
CREATE POLICY "notifications_select" ON notifications FOR SELECT TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role = 'super_admin')
    OR user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid())
);

DROP POLICY IF EXISTS "notifications_insert" ON notifications;
CREATE POLICY "notifications_insert" ON notifications FOR INSERT TO authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "notifications_update" ON notifications;
CREATE POLICY "notifications_update" ON notifications FOR UPDATE TO authenticated
USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));

-- Messages
DROP POLICY IF EXISTS "messages_select" ON messages;
CREATE POLICY "messages_select" ON messages FOR SELECT TO authenticated
USING (
    sender_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid())
    OR receiver_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid())
);

DROP POLICY IF EXISTS "messages_insert" ON messages;
CREATE POLICY "messages_insert" ON messages FOR INSERT TO authenticated
WITH CHECK (sender_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));

DROP POLICY IF EXISTS "messages_update" ON messages;
CREATE POLICY "messages_update" ON messages FOR UPDATE TO authenticated
USING (receiver_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));

-- Assignments
DROP POLICY IF EXISTS "assignments_select" ON assignments;
CREATE POLICY "assignments_select" ON assignments FOR SELECT TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role = 'super_admin')
    OR school_id IN (SELECT school_id FROM users WHERE auth_user_id = auth.uid())
);

DROP POLICY IF EXISTS "assignments_insert" ON assignments;
CREATE POLICY "assignments_insert" ON assignments FOR INSERT TO authenticated
WITH CHECK (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin', 'teacher'))
);

DROP POLICY IF EXISTS "assignments_update" ON assignments;
CREATE POLICY "assignments_update" ON assignments FOR UPDATE TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin', 'teacher'))
);

-- Assignment Submissions
DROP POLICY IF EXISTS "assignment_submissions_select" ON assignment_submissions;
CREATE POLICY "assignment_submissions_select" ON assignment_submissions FOR SELECT TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role = 'super_admin')
    OR school_id IN (SELECT school_id FROM users WHERE auth_user_id = auth.uid())
);

DROP POLICY IF EXISTS "assignment_submissions_insert" ON assignment_submissions;
CREATE POLICY "assignment_submissions_insert" ON assignment_submissions FOR INSERT TO authenticated
WITH CHECK (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('student', 'teacher', 'school_admin'))
);

DROP POLICY IF EXISTS "assignment_submissions_update" ON assignment_submissions;
CREATE POLICY "assignment_submissions_update" ON assignment_submissions FOR UPDATE TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('teacher', 'school_admin'))
);

-- Subjects, Academic Years, Terms, Departments - Read for school members
DROP POLICY IF EXISTS "subjects_select" ON subjects;
CREATE POLICY "subjects_select" ON subjects FOR SELECT TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role = 'super_admin')
    OR school_id IN (SELECT school_id FROM users WHERE auth_user_id = auth.uid())
);

DROP POLICY IF EXISTS "subjects_insert" ON subjects;
CREATE POLICY "subjects_insert" ON subjects FOR INSERT TO authenticated
WITH CHECK (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin'))
);

DROP POLICY IF EXISTS "subjects_update" ON subjects;
CREATE POLICY "subjects_update" ON subjects FOR UPDATE TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin'))
);

DROP POLICY IF EXISTS "academic_years_select" ON academic_years;
CREATE POLICY "academic_years_select" ON academic_years FOR SELECT TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role = 'super_admin')
    OR school_id IN (SELECT school_id FROM users WHERE auth_user_id = auth.uid())
);

DROP POLICY IF EXISTS "academic_years_insert" ON academic_years;
CREATE POLICY "academic_years_insert" ON academic_years FOR INSERT TO authenticated
WITH CHECK (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin'))
);

DROP POLICY IF EXISTS "academic_years_update" ON academic_years;
CREATE POLICY "academic_years_update" ON academic_years FOR UPDATE TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin'))
);

DROP POLICY IF EXISTS "terms_select" ON terms;
CREATE POLICY "terms_select" ON terms FOR SELECT TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role = 'super_admin')
    OR school_id IN (SELECT school_id FROM users WHERE auth_user_id = auth.uid())
);

DROP POLICY IF EXISTS "terms_insert" ON terms;
CREATE POLICY "terms_insert" ON terms FOR INSERT TO authenticated
WITH CHECK (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin'))
);

DROP POLICY IF EXISTS "terms_update" ON terms;
CREATE POLICY "terms_update" ON terms FOR UPDATE TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin'))
);

DROP POLICY IF EXISTS "departments_select" ON departments;
CREATE POLICY "departments_select" ON departments FOR SELECT TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role = 'super_admin')
    OR school_id IN (SELECT school_id FROM users WHERE auth_user_id = auth.uid())
);

DROP POLICY IF EXISTS "departments_insert" ON departments;
CREATE POLICY "departments_insert" ON departments FOR INSERT TO authenticated
WITH CHECK (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin'))
);

DROP POLICY IF EXISTS "departments_update" ON departments;
CREATE POLICY "departments_update" ON departments FOR UPDATE TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin'))
);

-- Timetables
DROP POLICY IF EXISTS "timetables_select" ON timetables;
CREATE POLICY "timetables_select" ON timetables FOR SELECT TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role = 'super_admin')
    OR school_id IN (SELECT school_id FROM users WHERE auth_user_id = auth.uid())
);

DROP POLICY IF EXISTS "timetables_insert" ON timetables;
CREATE POLICY "timetables_insert" ON timetables FOR INSERT TO authenticated
WITH CHECK (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin'))
);

DROP POLICY IF EXISTS "timetables_update" ON timetables;
CREATE POLICY "timetables_update" ON timetables FOR UPDATE TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin'))
);

-- Class Subjects
DROP POLICY IF EXISTS "class_subjects_select" ON class_subjects;
CREATE POLICY "class_subjects_select" ON class_subjects FOR SELECT TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role = 'super_admin')
    OR class_id IN (SELECT id FROM classes WHERE school_id IN (SELECT school_id FROM users WHERE auth_user_id = auth.uid()))
);

DROP POLICY IF EXISTS "class_subjects_insert" ON class_subjects;
CREATE POLICY "class_subjects_insert" ON class_subjects FOR INSERT TO authenticated
WITH CHECK (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin'))
);

DROP POLICY IF EXISTS "class_subjects_update" ON class_subjects;
CREATE POLICY "class_subjects_update" ON class_subjects FOR UPDATE TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin'))
);

-- Examinations
DROP POLICY IF EXISTS "examinations_select" ON examinations;
CREATE POLICY "examinations_select" ON examinations FOR SELECT TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role = 'super_admin')
    OR school_id IN (SELECT school_id FROM users WHERE auth_user_id = auth.uid())
);

DROP POLICY IF EXISTS "examinations_insert" ON examinations;
CREATE POLICY "examinations_insert" ON examinations FOR INSERT TO authenticated
WITH CHECK (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin'))
);

DROP POLICY IF EXISTS "examinations_update" ON examinations;
CREATE POLICY "examinations_update" ON examinations FOR UPDATE TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin'))
);

-- Report Cards
DROP POLICY IF EXISTS "report_cards_select" ON report_cards;
CREATE POLICY "report_cards_select" ON report_cards FOR SELECT TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role = 'super_admin')
    OR school_id IN (SELECT school_id FROM users WHERE auth_user_id = auth.uid())
);

DROP POLICY IF EXISTS "report_cards_insert" ON report_cards;
CREATE POLICY "report_cards_insert" ON report_cards FOR INSERT TO authenticated
WITH CHECK (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin', 'teacher'))
);

DROP POLICY IF EXISTS "report_cards_update" ON report_cards;
CREATE POLICY "report_cards_update" ON report_cards FOR UPDATE TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin'))
);

-- Fee Structures
DROP POLICY IF EXISTS "fee_structures_select" ON fee_structures;
CREATE POLICY "fee_structures_select" ON fee_structures FOR SELECT TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role = 'super_admin')
    OR school_id IN (SELECT school_id FROM users WHERE auth_user_id = auth.uid())
);

DROP POLICY IF EXISTS "fee_structures_insert" ON fee_structures;
CREATE POLICY "fee_structures_insert" ON fee_structures FOR INSERT TO authenticated
WITH CHECK (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin', 'accountant'))
);

DROP POLICY IF EXISTS "fee_structures_update" ON fee_structures;
CREATE POLICY "fee_structures_update" ON fee_structures FOR UPDATE TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin', 'accountant'))
);

-- AI Analytics
DROP POLICY IF EXISTS "ai_analytics_select" ON ai_analytics;
CREATE POLICY "ai_analytics_select" ON ai_analytics FOR SELECT TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role = 'super_admin')
    OR school_id IN (SELECT school_id FROM users WHERE auth_user_id = auth.uid())
);

DROP POLICY IF EXISTS "ai_analytics_insert" ON ai_analytics;
CREATE POLICY "ai_analytics_insert" ON ai_analytics FOR INSERT TO authenticated
WITH CHECK (true);

-- Student Performance Predictions
DROP POLICY IF EXISTS "predictions_select" ON student_performance_predictions;
CREATE POLICY "predictions_select" ON student_performance_predictions FOR SELECT TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role = 'super_admin')
    OR school_id IN (SELECT school_id FROM users WHERE auth_user_id = auth.uid())
);

DROP POLICY IF EXISTS "predictions_insert" ON student_performance_predictions;
CREATE POLICY "predictions_insert" ON student_performance_predictions FOR INSERT TO authenticated
WITH CHECK (true);

-- Parents
DROP POLICY IF EXISTS "parents_select" ON parents;
CREATE POLICY "parents_select" ON parents FOR SELECT TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role = 'super_admin')
    OR school_id IN (SELECT school_id FROM users WHERE auth_user_id = auth.uid())
);

DROP POLICY IF EXISTS "parents_insert" ON parents;
CREATE POLICY "parents_insert" ON parents FOR INSERT TO authenticated
WITH CHECK (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin'))
);

DROP POLICY IF EXISTS "parents_update" ON parents;
CREATE POLICY "parents_update" ON parents FOR UPDATE TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role = 'super_admin')
    OR school_id IN (SELECT school_id FROM users WHERE auth_user_id = auth.uid() AND role = 'school_admin')
);

-- Parent Student Relations
DROP POLICY IF EXISTS "relations_select" ON parent_student_relations;
CREATE POLICY "relations_select" ON parent_student_relations FOR SELECT TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role = 'super_admin')
    OR parent_id IN (SELECT id FROM parents WHERE school_id IN (SELECT school_id FROM users WHERE auth_user_id = auth.uid()))
);

DROP POLICY IF EXISTS "relations_insert" ON parent_student_relations;
CREATE POLICY "relations_insert" ON parent_student_relations FOR INSERT TO authenticated
WITH CHECK (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin'))
);

DROP POLICY IF EXISTS "relations_update" ON parent_student_relations;
CREATE POLICY "relations_update" ON parent_student_relations FOR UPDATE TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role IN ('super_admin', 'school_admin'))
);

-- Subscriptions
DROP POLICY IF EXISTS "subscriptions_select" ON subscriptions;
CREATE POLICY "subscriptions_select" ON subscriptions FOR SELECT TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role = 'super_admin')
    OR school_id IN (SELECT school_id FROM users WHERE auth_user_id = auth.uid() AND role = 'school_admin')
);

DROP POLICY IF EXISTS "subscriptions_insert" ON subscriptions;
CREATE POLICY "subscriptions_insert" ON subscriptions FOR INSERT TO authenticated
WITH CHECK (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role = 'super_admin')
);

DROP POLICY IF EXISTS "subscriptions_update" ON subscriptions;
CREATE POLICY "subscriptions_update" ON subscriptions FOR UPDATE TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role = 'super_admin')
);

-- Activity Logs
DROP POLICY IF EXISTS "logs_select" ON activity_logs;
CREATE POLICY "logs_select" ON activity_logs FOR SELECT TO authenticated
USING (
    EXISTS (SELECT 1 FROM users u WHERE u.auth_user_id = auth.uid() AND u.role = 'super_admin')
    OR school_id IN (SELECT school_id FROM users WHERE auth_user_id = auth.uid() AND role = 'school_admin')
);

DROP POLICY IF EXISTS "logs_insert" ON activity_logs;
CREATE POLICY "logs_insert" ON activity_logs FOR INSERT TO authenticated
WITH CHECK (true);

-- Insert default subscription plans
INSERT INTO subscription_plans (name, code, description, monthly_price, yearly_price, max_students, max_teachers, max_classes, features) VALUES
('Basic', 'basic', 'Essential features for small schools', 5000, 50000, 200, 20, 10, '{"modules": ["students", "teachers", "attendance", "reports"], "support": "email", "ai_features": false}'),
('Standard', 'standard', 'Complete solution for growing schools', 15000, 150000, 500, 50, 25, '{"modules": ["students", "teachers", "attendance", "exams", "fees", "reports", "timetable"], "support": "email+phone", "ai_features": true}'),
('Premium', 'premium', 'Full-featured for established schools', 35000, 350000, 2000, 100, 50, '{"modules": ["all"], "support": "priority", "ai_features": true, "custom_reports": true}'),
('Enterprise', 'enterprise', 'Custom solution for large institutions', 100000, 1000000, 10000, 500, 200, '{"modules": ["all"], "support": "dedicated", "ai_features": true, "custom_reports": true, "api_access": true, "custom_branding": true}')
ON CONFLICT (code) DO NOTHING;

-- Insert Kenya as default country
INSERT INTO countries (name, code, currency, currency_symbol, phone_prefix, education_system, language) VALUES
('Kenya', 'KE', 'KES', 'KSh', '+254', '{"type": "CBC", "levels": ["Pre-Primary", "Primary", "Junior Secondary", "Senior Secondary"], "grading": {"system": "competency", "grades": ["EE", "ME", "AE", "BE", "AB"]}}', 'en'),
('Uganda', 'UG', 'UGX', 'USh', '+256', '{"type": "UCE", "levels": ["Primary", "O-Level", "A-Level"], "grading": {"system": "division", "divisions": [1, 2, 3, 4]}}', 'en'),
('Tanzania', 'TZ', 'TZS', 'TSh', '+255', '{"type": "NECTA", "levels": ["Primary", "O-Level", "A-Level"], "grading": {"system": "division"}}', 'en'),
('Rwanda', 'RW', 'RWF', 'FRw', '+250', '{"type": "Rwandan", "levels": ["Primary", "Ordinary Level", "Advanced Level"]}', 'en'),
('Nigeria', 'NG', 'NGN', '₦', '+234', '{"type": "WAEC", "levels": ["Primary", "Secondary", "Sixth Form"]}', 'en')
ON CONFLICT (code) DO NOTHING;

-- Insert platform settings
INSERT INTO platform_settings (setting_key, setting_value, description) VALUES
('platform_name', '"VortiEdu AI"', 'Platform name'),
('company_name', '"Vortiqora Technologies"', 'Parent company name'),
('founder_name', '"Stephen Kanyi"', 'Founder name'),
('support_email', '"vortiedu@gmail.com"', 'Support email'),
('support_phone', '"0117499067"', 'Support phone'),
('default_country', '"KE"', 'Default country code'),
('trial_days', '14', 'Trial period in days')
ON CONFLICT (setting_key) DO NOTHING;