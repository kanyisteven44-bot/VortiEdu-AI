import { useState } from 'react';
import {
  Settings as SettingsIcon, User, Building2, Bell, Shield, Palette,
  Globe, Mail, Phone, MapPin, Save, Camera, Key, Clock,
  Smartphone, CreditCard, Users, ChevronRight, Moon, Sun
} from 'lucide-react';
import Layout from '../../components/Layout';
import { Card, Button, Input, Select, Badge } from '../../components/ui';
import { useAuth } from '../../lib/auth';

interface SettingsSection {
  id: string;
  title: string;
  icon: React.ReactNode;
  description: string;
}

const sections: SettingsSection[] = [
  { id: 'profile', title: 'Profile Settings', icon: <User size={20} />, description: 'Update your personal information' },
  { id: 'school', title: 'School Settings', icon: <Building2 size={20} />, description: 'Manage school details and branding' },
  { id: 'notifications', title: 'Notifications', icon: <Bell size={20} />, description: 'Configure alerts and updates' },
  { id: 'security', title: 'Security', icon: <Shield size={20} />, description: 'Password and authentication' },
  { id: 'appearance', title: 'Appearance', icon: <Palette size={20} />, description: 'Customize the interface' },
];

export default function SettingsPage() {
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState('profile');
  const [saving, setSaving] = useState(false);
  const [profile, setProfile] = useState({
    firstName: user?.first_name || '',
    lastName: user?.last_name || '',
    email: user?.email || '',
    phone: '0117499067',
  });
  const [school, setSchool] = useState({
    name: 'Sunshine Academy',
    motto: 'Excellence in Education',
    email: 'info@sunshineacademy.sc.ke',
    phone: '+254 720 123 456',
    address: 'Nairobi, Kenya',
    logo: null as File | null,
  });
  const [notifications, setNotifications] = useState({
    email: true,
    sms: true,
    push: false,
    attendance: true,
    fees: true,
    exams: true,
    announcements: true,
  });
  const [appearance, setAppearance] = useState({
    theme: 'light',
    language: 'en',
    timezone: 'Africa/Nairobi',
    dateFormat: 'DD/MM/YYYY',
  });

  const canEditSchool = ['super_admin', 'school_admin'].includes(user?.role || '');

  const handleSave = async () => {
    setSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setSaving(false);
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'profile':
        return (
          <div className="space-y-6">
            {/* Avatar */}
            <div className="flex items-center gap-6">
              <div className="relative">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-3xl font-bold">
                  {profile.firstName[0]}{profile.lastName[0]}
                </div>
                <button className="absolute -bottom-2 -right-2 p-2 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow">
                  <Camera size={16} className="text-gray-600" />
                </button>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 text-lg">{profile.firstName} {profile.lastName}</h3>
                <p className="text-gray-500">{user?.role?.replace('_', ' ')}</p>
                <Badge variant="success" size="sm" className="mt-1">Active</Badge>
              </div>
            </div>

            {/* Form */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="First Name"
                value={profile.firstName}
                onChange={e => setProfile({ ...profile, firstName: e.target.value })}
              />
              <Input
                label="Last Name"
                value={profile.lastName}
                onChange={e => setProfile({ ...profile, lastName: e.target.value })}
              />
              <Input
                label="Email Address"
                type="email"
                value={profile.email}
                onChange={e => setProfile({ ...profile, email: e.target.value })}
              />
              <Input
                label="Phone Number"
                value={profile.phone}
                onChange={e => setProfile({ ...profile, phone: e.target.value })}
              />
            </div>

            <div className="pt-4 border-t border-gray-100">
              <Button onClick={handleSave} loading={saving}>
                <Save size={16} /> Save Changes
              </Button>
            </div>
          </div>
        );

      case 'school':
        return (
          <div className="space-y-6">
            {!canEditSchool && (
              <div className="p-4 bg-warning-50 border border-warning-200 rounded-xl">
                <p className="text-sm text-warning-700">You don't have permission to modify school settings.</p>
              </div>
            )}

            {/* School Logo */}
            <div className="flex items-center gap-6">
              <div className="relative">
                <img src="/VortiEdu_logo.png" alt="School Logo" className="w-24 h-24 object-contain rounded-2xl bg-gray-50 p-2" />
                {canEditSchool && (
                  <button className="absolute -bottom-2 -right-2 p-2 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow">
                    <Camera size={16} className="text-gray-600" />
                  </button>
                )}
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 text-lg">{school.name}</h3>
                <p className="text-gray-500 italic">"{school.motto}"</p>
              </div>
            </div>

            {/* Form */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="School Name"
                value={school.name}
                onChange={e => setSchool({ ...school, name: e.target.value })}
                disabled={!canEditSchool}
              />
              <Input
                label="School Motto"
                value={school.motto}
                onChange={e => setSchool({ ...school, motto: e.target.value })}
                disabled={!canEditSchool}
              />
              <Input
                label="Contact Email"
                type="email"
                value={school.email}
                onChange={e => setSchool({ ...school, email: e.target.value })}
                disabled={!canEditSchool}
              />
              <Input
                label="Contact Phone"
                value={school.phone}
                onChange={e => setSchool({ ...school, phone: e.target.value })}
                disabled={!canEditSchool}
              />
              <Input
                label="Address"
                value={school.address}
                onChange={e => setSchool({ ...school, address: e.target.value })}
                disabled={!canEditSchool}
                className="md:col-span-2"
              />
            </div>

            {canEditSchool && (
              <div className="pt-4 border-t border-gray-100">
                <Button onClick={handleSave} loading={saving}>
                  <Save size={16} /> Save School Settings
                </Button>
              </div>
            )}
          </div>
        );

      case 'notifications':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-gray-800 mb-4">Notification Channels</h3>
              <div className="space-y-3">
                {[
                  { id: 'email', label: 'Email Notifications', icon: <Mail size={18} />, desc: 'Receive updates via email' },
                  { id: 'sms', label: 'SMS Notifications', icon: <Smartphone size={18} />, desc: 'Get alerts via SMS' },
                  { id: 'push', label: 'Push Notifications', icon: <Bell size={18} />, desc: 'Browser push notifications' },
                ].map(item => (
                  <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-gray-500">
                        {item.icon}
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">{item.label}</p>
                        <p className="text-sm text-gray-500">{item.desc}</p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notifications[item.id as keyof typeof notifications]}
                        onChange={e => setNotifications({ ...notifications, [item.id]: e.target.checked })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600" />
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-gray-800 mb-4">Notification Types</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  { id: 'attendance', label: 'Attendance Alerts', desc: 'Absent/late notifications' },
                  { id: 'fees', label: 'Fee Reminders', desc: 'Payment due dates' },
                  { id: 'exams', label: 'Exam Updates', desc: 'Results and schedules' },
                  { id: 'announcements', label: 'Announcements', desc: 'School-wide notices' },
                ].map(item => (
                  <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div>
                      <p className="font-medium text-gray-800">{item.label}</p>
                      <p className="text-sm text-gray-500">{item.desc}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notifications[item.id as keyof typeof notifications]}
                        onChange={e => setNotifications({ ...notifications, [item.id]: e.target.checked })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600" />
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100">
              <Button onClick={handleSave} loading={saving}>
                <Save size={16} /> Save Preferences
              </Button>
            </div>
          </div>
        );

      case 'security':
        return (
          <div className="space-y-6">
            {/* Change Password */}
            <Card className="p-5 border border-gray-100">
              <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Key size={18} /> Change Password
              </h3>
              <div className="space-y-4">
                <Input label="Current Password" type="password" placeholder="Enter current password" />
                <Input label="New Password" type="password" placeholder="Enter new password" />
                <Input label="Confirm Password" type="password" placeholder="Confirm new password" />
              </div>
              <Button className="mt-4">
                Update Password
              </Button>
            </Card>

            {/* Two-Factor Auth */}
            <Card className="p-5 border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-800">Two-Factor Authentication</h3>
                  <p className="text-sm text-gray-500 mt-1">Add an extra layer of security to your account</p>
                </div>
                <Badge variant="warning" size="sm">Not Enabled</Badge>
              </div>
              <Button variant="outline" className="mt-4">
                Enable 2FA
              </Button>
            </Card>

            {/* Active Sessions */}
            <Card className="p-5 border border-gray-100">
              <h3 className="font-semibold text-gray-800 mb-4">Active Sessions</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-success-100 rounded-xl flex items-center justify-center">
                      <Globe size={18} className="text-success-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">Chrome on Windows</p>
                      <p className="text-xs text-gray-500">Nairobi, Kenya · Current</p>
                    </div>
                  </div>
                  <Badge variant="success" size="sm">Active</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-200 rounded-xl flex items-center justify-center">
                      <Smartphone size={18} className="text-gray-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">Safari on iPhone</p>
                      <p className="text-xs text-gray-500">2 hours ago</p>
                    </div>
                  </div>
                  <button className="text-sm text-error-600 hover:text-error-700 font-medium">
                    Revoke
                  </button>
                </div>
              </div>
            </Card>
          </div>
        );

      case 'appearance':
        return (
          <div className="space-y-6">
            {/* Theme */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-4">Theme</h3>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'light', label: 'Light', icon: <Sun size={24} /> },
                  { id: 'dark', label: 'Dark', icon: <Moon size={24} /> },
                  { id: 'system', label: 'System', icon: <Globe size={24} /> },
                ].map(theme => (
                  <button
                    key={theme.id}
                    onClick={() => setAppearance({ ...appearance, theme: theme.id })}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      appearance.theme === theme.id
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <div className={appearance.theme === theme.id ? 'text-primary-600' : 'text-gray-500'}>
                        {theme.icon}
                      </div>
                      <span className="text-sm font-medium text-gray-800">{theme.label}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Language & Region */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Language"
                options={[
                  { value: 'en', label: 'English' },
                  { value: 'sw', label: 'Kiswahili' },
                  { value: 'fr', label: 'Français' },
                ]}
                value={appearance.language}
                onChange={e => setAppearance({ ...appearance, language: e.target.value })}
              />
              <Select
                label="Timezone"
                options={[
                  { value: 'Africa/Nairobi', label: 'East Africa Time (EAT)' },
                  { value: 'Africa/Lagos', label: 'West Africa Time (WAT)' },
                  { value: 'Africa/Johannesburg', label: 'South Africa Time (SAST)' },
                ]}
                value={appearance.timezone}
                onChange={e => setAppearance({ ...appearance, timezone: e.target.value })}
              />
              <Select
                label="Date Format"
                options={[
                  { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY' },
                  { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY' },
                  { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD' },
                ]}
                value={appearance.dateFormat}
                onChange={e => setAppearance({ ...appearance, dateFormat: e.target.value })}
              />
            </div>

            <div className="pt-4 border-t border-gray-100">
              <Button onClick={handleSave} loading={saving}>
                <Save size={16} /> Save Settings
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Layout title="Settings" subtitle="Manage your preferences and account">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar */}
        <Card className="lg:w-72 p-4 flex-shrink-0">
          <div className="space-y-1">
            {sections.map(section => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all ${
                  activeSection === section.id
                    ? 'bg-primary-50 text-primary-700'
                    : 'hover:bg-gray-50 text-gray-600'
                }`}
              >
                <div className={activeSection === section.id ? 'text-primary-600' : 'text-gray-400'}>
                  {section.icon}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">{section.title}</p>
                  <p className="text-xs text-gray-400 hidden lg:block">{section.description}</p>
                </div>
                <ChevronRight size={16} className={`text-gray-400 ${activeSection === section.id ? 'text-primary-400' : ''}`} />
              </button>
            ))}
          </div>
        </Card>

        {/* Content */}
        <Card className="flex-1 p-6">
          {renderSection()}
        </Card>
      </div>
    </Layout>
  );
}
