-- Founder/Super Admin Setup - Security Tables
-- Using existing subscription plans

-- Get enterprise plan ID and kenya country ID
DO $$
DECLARE
  v_enterprise_plan_id UUID;
  v_kenya_country_id UUID;
BEGIN
  SELECT id INTO v_enterprise_plan_id FROM subscription_plans WHERE code = 'enterprise' LIMIT 1;
  SELECT id INTO v_kenya_country_id FROM countries WHERE code = 'KE' LIMIT 1;
  
  -- Create or update platform school
  INSERT INTO schools (id, name, slug, email, phone, address, city, country_id, school_type, education_level, curriculum_type, principal_name, principal_email, principal_phone, subscription_plan_id, subscription_status, is_active, is_verified)
  VALUES (
    '80000000-0000-0000-0000-000000000001',
    'VortiEdu AI Platform',
    'vortiedu-platform',
    'vortiedu@gmail.com',
    '0117499067',
    'Nairobi',
    'Nairobi',
    v_kenya_country_id,
    'primary',
    'primary',
    'CBC',
    'Stephen Kanyi',
    'vortiedu@gmail.com',
    '0117499067',
    v_enterprise_plan_id,
    'active',
    true,
    true
  )
  ON CONFLICT (slug) DO UPDATE SET
    email = EXCLUDED.email,
    phone = EXCLUDED.phone,
    is_active = EXCLUDED.is_active,
    is_verified = EXCLUDED.is_verified,
    subscription_plan_id = EXCLUDED.subscription_plan_id;
END $$;

-- Create audit log table if not exists
CREATE TABLE IF NOT EXISTS audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  school_id UUID REFERENCES schools(id) ON DELETE SET NULL,
  action VARCHAR(100) NOT NULL,
  entity_type VARCHAR(100),
  entity_id UUID,
  old_values JSONB,
  new_values JSONB,
  ip_address TEXT,
  user_agent TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS on audit_logs
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "super_admin_audit_logs" ON audit_logs;
DROP POLICY IF EXISTS "insert_audit_logs" ON audit_logs;

-- Audit logs policy
CREATE POLICY "super_admin_audit_logs" ON audit_logs
  FOR SELECT TO authenticated
  USING (
    EXISTS (SELECT 1 FROM users WHERE users.id = auth.uid() AND users.role = 'super_admin')
    OR EXISTS (SELECT 1 FROM users WHERE users.id = auth.uid() AND users.school_id = audit_logs.school_id)
  );

CREATE POLICY "insert_audit_logs" ON audit_logs
  FOR INSERT TO authenticated
  WITH CHECK (true);

-- Create two-factor auth table
CREATE TABLE IF NOT EXISTS user_two_factor (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE UNIQUE,
  secret VARCHAR(255) NOT NULL,
  backup_codes JSONB,
  enabled BOOLEAN DEFAULT false,
  verified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create user sessions table
CREATE TABLE IF NOT EXISTS user_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  token_hash VARCHAR(255) NOT NULL,
  device_info TEXT,
  ip_address TEXT,
  last_activity TIMESTAMPTZ DEFAULT NOW(),
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_audit_logs_user_id ON audit_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_school_id ON audit_logs(school_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created_at ON audit_logs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_user_sessions_user_id ON user_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_user_two_factor_user_id ON user_two_factor(user_id);

-- Comments
COMMENT ON TABLE users IS 'Platform users - Stephen Kanyi (vortiedu@gmail.com) is the founder. Create auth account first via Supabase Auth, then create users record linking to platform school (slug: vortiedu-platform)';
COMMENT ON TABLE audit_logs IS 'Tracks all user actions for security and compliance';
COMMENT ON TABLE user_two_factor IS 'Two-factor authentication settings for users';
COMMENT ON TABLE user_sessions IS 'Active user sessions tracking';