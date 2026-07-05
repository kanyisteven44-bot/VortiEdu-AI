import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  Users,
  CreditCard,
  TrendingUp,
  MapPin,
  Calendar,
  DollarSign,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Globe2,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
} from 'recharts';
import Layout from '../../components/Layout';
import { Card, StatCard, Badge, Button, Tabs } from '../../components/ui';
import { supabase } from '../../lib/supabase';
import type { School } from '../../types';

const monthlyData = [
  { month: 'Jan', schools: 45, revenue: 450000, users: 1200 },
  { month: 'Feb', schools: 52, revenue: 520000, users: 1450 },
  { month: 'Mar', schools: 58, revenue: 580000, users: 1680 },
  { month: 'Apr', schools: 65, revenue: 650000, users: 1950 },
  { month: 'May', schools: 72, revenue: 720000, users: 2200 },
  { month: 'Jun', schools: 85, revenue: 850000, users: 2650 },
];

const schoolDistribution = [
  { name: 'Primary', value: 42, color: '#2563EB' },
  { name: 'Secondary', value: 35, color: '#06B6D4' },
  { name: 'College', value: 12, color: '#8B5CF6' },
  { name: 'University', value: 8, color: '#22C55E' },
  { name: 'Technical', value: 3, color: '#F59E0B' },
];

const countryData = [
  { name: 'Kenya', schools: 65, students: 45000 },
  { name: 'Uganda', schools: 12, students: 8000 },
  { name: 'Tanzania', schools: 8, students: 5200 },
  { name: 'Nigeria', schools: 15, students: 15000 },
];

export default function SuperAdminDashboard() {
  const [schools, setSchools] = useState<School[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchSchools();
  }, []);

  const fetchSchools = async () => {
    try {
      const { data, error } = await supabase
        .from('schools')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(10);

      if (!error && data) {
        setSchools(data);
      }
    } catch (err) {
      console.error('Error fetching schools:', err);
    } finally {
      setLoading(false);
    }
  };

  const stats = [
    {
      title: 'Total Schools',
      value: schools.length > 0 ? schools.length : 156,
      subtitle: 'Across Africa',
      icon: <Building2 size={24} />,
      trend: { value: 12, isPositive: true },
      color: 'primary' as const,
    },
    {
      title: 'Total Students',
      value: '73,200',
      subtitle: 'Enrolled students',
      icon: <Users size={24} />,
      trend: { value: 8, isPositive: true },
      color: 'secondary' as const,
    },
    {
      title: 'Monthly Revenue',
      value: 'KSh 2.4M',
      subtitle: 'This month',
      icon: <DollarSign size={24} />,
      trend: { value: 15, isPositive: true },
      color: 'accent' as const,
    },
    {
      title: 'Active Users',
      value: '12,450',
      subtitle: 'Last 30 days',
      icon: <Activity size={24} />,
      trend: { value: 3, isPositive: false },
      color: 'success' as const,
    },
  ];

  return (
    <Layout title="Super Admin Dashboard" subtitle="Platform overview and management">
      <div className="space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>

        {/* Tabs */}
        <Tabs
          tabs={[
            { id: 'overview', label: 'Overview' },
            { id: 'analytics', label: 'Analytics' },
            { id: 'schools', label: 'Schools' },
            { id: 'subscriptions', label: 'Subscriptions' },
          ]}
          activeTab={activeTab}
          onChange={setActiveTab}
        />

        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Revenue Chart */}
            <Card className="lg:col-span-2 p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Platform Growth</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={monthlyData}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="month" tick={{ fill: '#6B7280', fontSize: 12 }} />
                    <YAxis yAxisId="left" tick={{ fill: '#6B7280', fontSize: 12 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#fff',
                        border: '1px solid #E5E7EB',
                        borderRadius: '8px',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                      }}
                    />
                    <Area
                      yAxisId="left"
                      type="monotone"
                      dataKey="revenue"
                      stroke="#2563EB"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorRevenue)"
                      name="Revenue (KSh)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Card>

            {/* School Distribution */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">School Distribution</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={schoolDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {schoolDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 space-y-2">
                {schoolDistribution.map((item) => (
                  <div key={item.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-gray-600">{item.name}</span>
                    </div>
                    <span className="font-medium text-gray-800">{item.value}%</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Country Stats */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Schools by Country</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={countryData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis type="number" tick={{ fill: '#6B7280', fontSize: 12 }} />
                    <YAxis type="category" dataKey="name" tick={{ fill: '#6B7280', fontSize: 12 }} width={80} />
                    <Tooltip />
                    <Bar dataKey="schools" fill="#2563EB" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>

            {/* Recent Schools */}
            <Card className="lg:col-span-2 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Recent Schools</h3>
                <Link to="/super-admin/schools">
                  <Button variant="ghost" size="sm">View All</Button>
                </Link>
              </div>
              <div className="table-container">
                <table className="table">
                  <thead>
                    <tr>
                      <th>School</th>
                      <th>Type</th>
                      <th>Location</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name: 'St. Mary Academy', type: 'Primary', location: 'Nairobi', status: 'active' },
                      { name: 'Kisumu High', type: 'Secondary', location: 'Kisumu', status: 'active' },
                      { name: 'Mombasa International', type: 'International', location: 'Mombasa', status: 'trial' },
                      { name: 'Eldoret Technical', type: 'Technical', location: 'Eldoret', status: 'pending' },
                      { name: 'Nakuru Academy', type: 'Secondary', location: 'Nakuru', status: 'active' },
                    ].map((school, index) => (
                      <tr key={index}>
                        <td>
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg flex items-center justify-center text-white font-semibold text-sm">
                              {school.name.charAt(0)}
                            </div>
                            <span className="font-medium text-gray-800">{school.name}</span>
                          </div>
                        </td>
                        <td className="text-gray-600">{school.type}</td>
                        <td className="text-gray-600">{school.location}</td>
                        <td>
                          <Badge variant={school.status === 'active' ? 'success' : school.status === 'trial' ? 'warning' : 'secondary'}>
                            {school.status}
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

        {activeTab === 'analytics' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">User Growth</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="month" tick={{ fill: '#6B7280', fontSize: 12 }} />
                    <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="users"
                      stroke="#06B6D4"
                      strokeWidth={2}
                      fill="#06B6D420"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Card>
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Subscription Plans</h3>
              <div className="space-y-4">
                {[
                  { plan: 'Basic', schools: 45, revenue: 'KSh 225K', percentage: 29 },
                  { plan: 'Standard', schools: 62, revenue: 'KSh 930K', percentage: 40 },
                  { plan: 'Premium', schools: 35, revenue: 'KSh 1.2M', percentage: 22 },
                  { plan: 'Enterprise', schools: 14, revenue: 'KSh 1.4M', percentage: 9 },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="flex-1">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium text-gray-800">{item.plan}</span>
                        <span className="text-gray-500">{item.schools} schools</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary-600 rounded-full transition-all duration-500"
                          style={{ width: `${item.percentage}%` }}
                        />
                      </div>
                    </div>
                    <span className="text-sm font-medium text-gray-800 w-24 text-right">{item.revenue}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'schools' && (
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-800">All Schools</h3>
              <Link to="/super-admin/schools/new">
                <Button>Add School</Button>
              </Link>
            </div>
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>School Name</th>
                    <th>Type</th>
                    <th>Location</th>
                    <th>Students</th>
                    <th>Subscription</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {schools.map((school) => (
                    <tr key={school.id}>
                      <td>
                        <div className="flex items-center gap-3">
                          {school.logo_url ? (
                            <img src={school.logo_url} alt={school.name} className="w-10 h-10 rounded-lg object-cover" />
                          ) : (
                            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg flex items-center justify-center text-white font-semibold">
                              {school.name.charAt(0)}
                            </div>
                          )}
                          <div>
                            <p className="font-medium text-gray-800">{school.name}</p>
                            <p className="text-xs text-gray-500">{school.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="text-gray-600 capitalize">{school.school_type}</td>
                      <td className="text-gray-600">{school.city}</td>
                      <td className="text-gray-600">{school.total_students}</td>
                      <td>
                        <Badge variant="primary" size="sm">{school.subscription_status}</Badge>
                      </td>
                      <td>
                        <Badge variant={school.is_active ? 'success' : 'error'} size="sm">
                          {school.is_active ? 'Active' : 'Inactive'}
                        </Badge>
                      </td>
                      <td>
                        <Link to={`/super-admin/schools/${school.id}`} className="text-primary-600 hover:text-primary-700 font-medium text-sm">
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {activeTab === 'subscriptions' && (
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">Subscription Overview</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              {[
                { label: 'Active Subscriptions', value: 145, trend: '+12%' },
                { label: 'Trial Accounts', value: 23, trend: '+5%' },
                { label: 'Expiring This Month', value: 8, trend: 'Action needed' },
                { label: 'Revenue This Month', value: 'KSh 2.4M', trend: '+15%' },
              ].map((item, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-500">{item.label}</p>
                  <p className="text-2xl font-bold text-gray-800 mt-1">{item.value}</p>
                  <p className="text-xs text-primary-600 mt-1">{item.trend}</p>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
    </Layout>
  );
}
