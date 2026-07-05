-- Add new user roles for attachment students and job applicants

-- Update the role constraint on users table
ALTER TABLE users DROP CONSTRAINT IF EXISTS users_role_check;

ALTER TABLE users ADD CONSTRAINT users_role_check 
CHECK (role IN ('super_admin', 'school_admin', 'teacher', 'student', 'parent', 'accountant', 'attachment_student', 'job_applicant'));

-- Update hooks.tsx to support new roles
COMMENT ON COLUMN users.role IS 'User roles: super_admin (platform owner), school_admin, teacher, student, parent, accountant, attachment_student (university attachment), job_applicant (teacher job seeker)';