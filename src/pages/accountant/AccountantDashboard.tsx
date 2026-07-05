import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  DollarSign,
  TrendingUp,
  Users,
  FileText,
  CreditCard,
  Calendar,
  Download,
  AlertCircle,
  CheckCircle,
  Clock,
  Printer,
  Receipt,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import Layout from '../../components/Layout';
import { Card, StatCard, Badge, Button, Tabs, Modal, Input, Select } from '../../components/ui';

const monthlyCollection = [
  { month: 'Jan', collected: 420000, expected: 500000 },
  { month: 'Feb', collected: 380000, expected: 500000 },
  { month: 'Mar', collected: 450000, expected: 500000 },
  { month: 'Apr', collected: 520000, expected: 500000 },
  { month: 'May', collected: 480000, expected: 500000 },
];

const paymentMethods = [
  { name: 'M-Pesa', value: 65, color: '#22C55E' },
  { name: 'Bank Transfer', value: 20, color: '#2563EB' },
  { name: 'Card', value: 10, color: '#8B5CF6' },
  { name: 'Cash', value: 5, color: '#F59E0B' },
];

const recentPayments = [
  { receipt: 'RCP001', student: 'John Kamau', amount: 25000, method: 'M-Pesa', date: 'Today', status: 'completed' },
  { receipt: 'RCP002', student: 'Mary Njeri', amount: 15000, method: 'Bank Transfer', date: 'Yesterday', status: 'completed' },
  { receipt: 'RCP003', student: 'Peter Ochieng', amount: 10000, method: 'M-Pesa', date: 'Mar 8', status: 'completed' },
  { receipt: 'RCP004', student: 'Grace Wanjiku', amount: 45000, method: 'M-Pesa', date: 'Mar 7', status: 'pending' },
];

const pendingInvoices = [
  { invoice: 'INV001', student: 'James Mwangi', amount: 45000, balance: 20000, due: 'Today' },
  { invoice: 'INV002', student: 'Ann Wambui', amount: 45000, balance: 45000, due: 'Mar 15' },
  { invoice: 'INV003', student: 'Michael Otieno', amount: 45000, balance: 15000, due: 'Mar 20' },
];

export default function AccountantDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showReceiptModal, setShowReceiptModal] = useState(false);

  const stats = [
    {
      title: 'Collected Today',
      value: 'KSh 125K',
      subtitle: '5 transactions',
      icon: <DollarSign size={24} />,
      trend: { value: 15, isPositive: true },
      color: 'success' as const,
    },
    {
      title: 'This Month',
      value: 'KSh 2.3M',
      subtitle: 'Total collection',
      icon: <TrendingUp size={24} />,
      trend: { value: 8, isPositive: true },
      color: 'primary' as const,
    },
    {
      title: 'Pending',
      value: 'KSh 1.5M',
      subtitle: 'Outstanding fees',
      icon: <AlertCircle size={24} />,
      color: 'warning' as const,
    },
    {
      title: 'Defaulters',
      value: 45,
      subtitle: 'Students with dues',
      icon: <Users size={24} />,
      color: 'error' as const,
    },
  ];

  return (
    <Layout title="Accountant Dashboard" subtitle="Fee collection and financial reports">
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Button variant="primary" onClick={() => setShowPaymentModal(true)}>
            <DollarSign size={18} />
            Record Payment
          </Button>
          <Button variant="outline">
            <FileText size={18} />
            Generate Invoice
          </Button>
          <Button variant="outline">
            <Receipt size={18} />
            Print Receipt
          </Button>
          <Button variant="outline">
            <Download size={18} />
            Export Report
          </Button>
        </div>

        {/* Tabs */}
        <Tabs
          tabs={[
            { id: 'overview', label: 'Overview' },
            { id: 'payments', label: 'Payments' },
            { id: 'invoices', label: 'Pending Invoices', count: pendingInvoices.length },
            { id: 'reports', label: 'Reports' },
          ]}
          activeTab={activeTab}
          onChange={setActiveTab}
        />

        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Collection Trend */}
            <Card className="lg:col-span-2 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Collection Trend</h3>
                <select className="text-sm border border-gray-200 rounded-lg px-3 py-1.5">
                  <option>Last 5 months</option>
                  <option>Last Year</option>
                </select>
              </div>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={monthlyCollection}>
                    <defs>
                      <linearGradient id="colorCollected" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22C55E" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorExpected" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="month" tick={{ fill: '#6B7280', fontSize: 12 }} />
                    <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} />
                    <Tooltip
                      formatter={(value: number) => `KSh ${(value / 1000).toFixed(0)}K`}
                    />
                    <Legend />
                    <Area type="monotone" dataKey="collected" name="Collected" stroke="#22C55E" fillOpacity={1} fill="url(#colorCollected)" strokeWidth={2} />
                    <Area type="monotone" dataKey="expected" name="Expected" stroke="#2563EB" fillOpacity={1} fill="url(#colorExpected)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Card>

            {/* Payment Methods Distribution */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Payment Methods</h3>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={paymentMethods}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={60}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {paymentMethods.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: number) => `${value}%`} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 space-y-2">
                {paymentMethods.map((method) => (
                  <div key={method.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: method.color }} />
                      <span className="text-gray-600">{method.name}</span>
                    </div>
                    <span className="font-medium text-gray-800">{method.value}%</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Recent Payments */}
            <Card className="lg:col-span-2 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Recent Payments</h3>
                <Link to="/accountant/payments">
                  <Button variant="ghost" size="sm">View All</Button>
                </Link>
              </div>
              <div className="table-container">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Receipt</th>
                      <th>Student</th>
                      <th>Amount</th>
                      <th>Method</th>
                      <th>Date</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentPayments.map((payment) => (
                      <tr key={payment.receipt}>
                        <td className="font-medium text-gray-800">{payment.receipt}</td>
                        <td className="text-gray-600">{payment.student}</td>
                        <td className="text-gray-800 font-medium">KSh {payment.amount.toLocaleString()}</td>
                        <td>
                          <Badge variant={payment.method === 'M-Pesa' ? 'success' : 'primary'} size="sm">
                            {payment.method}
                          </Badge>
                        </td>
                        <td className="text-gray-600">{payment.date}</td>
                        <td>
                          <Button variant="ghost" size="sm">
                            <Printer size={16} />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            {/* Quick Summary */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Today's Summary</h3>
              <div className="space-y-4">
                {[
                  { label: 'M-Pesa', amount: 'KSh 85,000', count: 12 },
                  { label: 'Bank Transfer', amount: 'KSh 25,000', count: 2 },
                  { label: 'Card', amount: 'KSh 10,000', count: 1 },
                  { label: 'Cash', amount: 'KSh 5,000', count: 2 },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-800">{item.label}</p>
                      <p className="text-xs text-gray-500">{item.count} transactions</p>
                    </div>
                    <p className="font-medium text-gray-800">{item.amount}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'payments' && (
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-800">All Payments</h3>
              <Button variant="primary" onClick={() => setShowPaymentModal(true)}>
                Record Payment
              </Button>
            </div>
            <div className="flex gap-4 mb-4">
              <input
                type="text"
                placeholder="Search by student name or receipt..."
                className="input flex-1"
              />
              <Select
                options={[
                  { value: 'all', label: 'All Methods' },
                  { value: 'mpesa', label: 'M-Pesa' },
                  { value: 'bank', label: 'Bank Transfer' },
                  { value: 'card', label: 'Card' },
                  { value: 'cash', label: 'Cash' },
                ]}
                className="w-40"
              />
              <input
                type="date"
                className="input w-40"
              />
            </div>
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Receipt</th>
                    <th>Student</th>
                    <th>Amount</th>
                    <th>Method</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentPayments.map((payment) => (
                    <tr key={payment.receipt}>
                      <td className="font-medium text-gray-800">{payment.receipt}</td>
                      <td className="text-gray-600">{payment.student}</td>
                      <td className="text-gray-800 font-medium">KSh {payment.amount.toLocaleString()}</td>
                      <td>
                        <Badge variant={payment.method === 'M-Pesa' ? 'success' : 'primary'} size="sm">
                          {payment.method}
                        </Badge>
                      </td>
                      <td className="text-gray-600">{payment.date}</td>
                      <td>
                        <Badge variant={payment.status === 'completed' ? 'success' : 'warning'} size="sm">
                          {payment.status}
                        </Badge>
                      </td>
                      <td>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">
                            <Printer size={16} />
                          </Button>
                          <Button variant="ghost" size="sm">View</Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {activeTab === 'invoices' && (
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">Pending Invoices</h3>
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Invoice</th>
                    <th>Student</th>
                    <th>Total Amount</th>
                    <th>Balance</th>
                    <th>Due Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pendingInvoices.map((invoice) => (
                    <tr key={invoice.invoice}>
                      <td className="font-medium text-gray-800">{invoice.invoice}</td>
                      <td className="text-gray-600">{invoice.student}</td>
                      <td className="text-gray-800 font-medium">KSh {invoice.amount.toLocaleString()}</td>
                      <td className="text-error-600 font-medium">KSh {invoice.balance.toLocaleString()}</td>
                      <td>
                        <span className={invoice.due === 'Today' ? 'text-error-600 font-medium' : 'text-gray-600'}>
                          {invoice.due}
                        </span>
                      </td>
                      <td>
                        <Button size="sm" onClick={() => setShowPaymentModal(true)}>Record Payment</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {activeTab === 'reports' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Fee Collection Report', icon: <DollarSign size={24} />, description: 'Fee collection summary by period' },
              { title: 'Defaulters List', icon: <AlertCircle size={24} />, description: 'Students with outstanding fees' },
              { title: 'Payment Method Analysis', icon: <CreditCard size={24} />, description: 'Breakdown by payment method' },
              { title: 'Daily Collection Report', icon: <Calendar size={24} />, description: 'Day-by-day collection report' },
              { title: 'Student Fee Statement', icon: <FileText size={24} />, description: 'Individual student statements' },
              { title: 'Outstanding Balance Report', icon: <TrendingUp size={24} />, description: 'Pending payments overview' },
            ].map((report, index) => (
              <Card key={index} className="p-5 hover:shadow-md transition-shadow cursor-pointer">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-gray-600">
                    {report.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-800">{report.title}</h4>
                    <p className="text-sm text-gray-500 mt-1">{report.description}</p>
                    <Button variant="outline" size="sm" className="mt-3">
                      <Download size={14} />
                      Generate
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Payment Modal */}
        <Modal
          isOpen={showPaymentModal}
          onClose={() => setShowPaymentModal(false)}
          title="Record Payment"
          size="lg"
        >
          <div className="space-y-4">
            <Input label="Student Name or Admission Number" placeholder="Search student..." />
            <div className="grid grid-cols-2 gap-4">
              <Input label="Amount (KSh)" type="number" placeholder="Enter amount" />
              <Select
                label="Payment Method"
                options={[
                  { value: 'mpesa', label: 'M-Pesa' },
                  { value: 'bank', label: 'Bank Transfer' },
                  { value: 'card', label: 'Card Payment' },
                  { value: 'cash', label: 'Cash' },
                ]}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input label="Phone Number (M-Pesa)" placeholder="+254..." />
              <Input label="Transaction Reference" placeholder="Transaction ID" />
            </div>
            <Input label="Notes" placeholder="Any additional notes..." />
          </div>
          <div className="flex gap-3 mt-6">
            <Button variant="outline" onClick={() => setShowPaymentModal(false)} fullWidth>Cancel</Button>
            <Button fullWidth>Record Payment</Button>
          </div>
        </Modal>
      </div>
    </Layout>
  );
}
