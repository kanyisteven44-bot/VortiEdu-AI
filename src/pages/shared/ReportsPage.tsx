import { useState } from 'react';
import {
  FileText, Download, Calendar, Users, GraduationCap, DollarSign,
  BookOpen, Clock, Filter, ChevronDown, CheckCircle, TrendingUp,
  BarChart3, FileSpreadsheet, FileDown, Printer, Eye
} from 'lucide-react';
import Layout from '../../components/Layout';
import { Card, Button, Select, Input, Badge, Modal } from '../../components/ui';
import { useAuth } from '../../lib/auth';

interface Report {
  id: string;
  title: string;
  category: 'students' | 'teachers' | 'finance' | 'attendance' | 'exams' | 'performance';
  description: string;
  lastGenerated?: string;
  icon: React.ReactNode;
}

const reports: Report[] = [
  { id: 'student-list', title: 'Student Master List', category: 'students', description: 'Complete list of all enrolled students with details', icon: <GraduationCap size={20} className="text-primary-600" /> },
  { id: 'student-performance', title: 'Student Performance Report', category: 'performance', description: 'Academic performance analysis by class and subject', icon: <TrendingUp size={20} className="text-success-600" /> },
  { id: 'attendance-summary', title: 'Attendance Summary', category: 'attendance', description: 'Daily attendance statistics and trends', icon: <Clock size={20} className="text-warning-600" /> },
  { id: 'fee-collection', title: 'Fee Collection Report', category: 'finance', description: 'Payment tracking and outstanding balances', icon: <DollarSign size={20} className="text-accent-600" /> },
  { id: 'exam-results', title: 'Exam Results Analysis', category: 'exams', description: 'Exam scores and grade distribution', icon: <BarChart3 size={20} className="text-secondary-600" /> },
  { id: 'teacher-workload', title: 'Teacher Workload Report', category: 'teachers', description: 'Classes, subjects, and contact hours per teacher', icon: <Users size={20} className="text-primary-600" /> },
  { id: 'class-performance', title: 'Class Performance Comparison', category: 'performance', description: 'Compare academic metrics across classes', icon: <BookOpen size={20} className="text-success-600" /> },
  { id: 'defaulters-list', title: 'Fee Defaulters Report', category: 'finance', description: 'Students with outstanding fee balances', icon: <DollarSign size={20} className="text-error-600" /> },
];

const categoryColors: Record<string, string> = {
  students: 'bg-primary-100 text-primary-700',
  teachers: 'bg-secondary-100 text-secondary-700',
  finance: 'bg-accent-100 text-accent-700',
  attendance: 'bg-warning-100 text-warning-700',
  exams: 'bg-success-100 text-success-700',
  performance: 'bg-blue-100 text-blue-700',
};

export default function ReportsPage() {
  const { user } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [showGenerateModal, setShowGenerateModal] = useState(false);
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [format, setFormat] = useState('pdf');
  const [generating, setGenerating] = useState(false);

  const canGenerate = ['super_admin', 'school_admin', 'accountant', 'teacher'].includes(user?.role || '');

  const filteredReports = selectedCategory === 'all'
    ? reports
    : reports.filter(r => r.category === selectedCategory);

  const handleGenerate = async () => {
    if (!selectedReport) return;
    setGenerating(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setGenerating(false);
    setShowGenerateModal(false);
  };

  const handleExport = (reportId: string, exportFormat: 'pdf' | 'excel' | 'csv') => {
    console.log(`Exporting ${reportId} as ${exportFormat}`);
  };

  return (
    <Layout title="Reports Center" subtitle="Generate and export comprehensive reports">
      <div className="space-y-6">
        {/* Filters */}
        <Card className="p-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="flex items-center gap-2 text-gray-600">
              <Filter size={18} />
              <span className="font-medium">Filter by:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {['all', 'students', 'teachers', 'finance', 'attendance', 'exams', 'performance'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    selectedCategory === cat
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </Card>

        {/* Reports Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredReports.map(report => (
            <Card key={report.id} className="p-5 hover:shadow-md transition-all border border-gray-100 hover:border-primary-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center flex-shrink-0">
                  {report.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-gray-800 truncate">{report.title}</h3>
                  </div>
                  <span className={`inline-block text-xs px-2 py-0.5 rounded-full ${categoryColors[report.category]}`}>
                    {report.category}
                  </span>
                  <p className="text-sm text-gray-500 mt-2 line-clamp-2">{report.description}</p>
                  {report.lastGenerated && (
                    <p className="text-xs text-gray-400 mt-2">Last generated: {report.lastGenerated}</p>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-100">
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => { setSelectedReport(report); setShowGenerateModal(true); }}
                  disabled={!canGenerate}
                  className="flex-1"
                >
                  <Eye size={14} /> Preview
                </Button>
                <div className="relative group">
                  <Button size="sm" className="flex-1" disabled={!canGenerate}>
                    <Download size={14} /> Export
                  </Button>
                  <div className="absolute right-0 mt-1 w-40 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                    <button
                      onClick={() => handleExport(report.id, 'pdf')}
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    >
                      <FileDown size={14} /> Export as PDF
                    </button>
                    <button
                      onClick={() => handleExport(report.id, 'excel')}
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    >
                      <FileSpreadsheet size={14} /> Export as Excel
                    </button>
                    <button
                      onClick={() => handleExport(report.id, 'csv')}
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    >
                      <FileText size={14} /> Export as CSV
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="p-4 bg-gradient-to-br from-primary-50 to-primary-100 border-primary-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
                <FileText size={18} className="text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-primary-700">{reports.length}</p>
                <p className="text-xs text-primary-600">Available Reports</p>
              </div>
            </div>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-success-50 to-success-100 border-success-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-success-600 rounded-xl flex items-center justify-center">
                <CheckCircle size={18} className="text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-success-700">24</p>
                <p className="text-xs text-success-600">Generated Today</p>
              </div>
            </div>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-accent-50 to-accent-100 border-accent-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-accent-600 rounded-xl flex items-center justify-center">
                <Download size={18} className="text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-accent-700">156</p>
                <p className="text-xs text-accent-600">Downloads This Week</p>
              </div>
            </div>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-secondary-50 to-secondary-100 border-secondary-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-secondary-600 rounded-xl flex items-center justify-center">
                <Printer size={18} className="text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-secondary-700">38</p>
                <p className="text-xs text-secondary-600">Printed This Month</p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Generate Report Modal */}
      <Modal
        isOpen={showGenerateModal}
        onClose={() => setShowGenerateModal(false)}
        title={`Generate ${selectedReport?.title || 'Report'}`}
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-600">{selectedReport?.description}</p>

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Start Date"
              type="date"
              value={dateRange.start}
              onChange={e => setDateRange({ ...dateRange, start: e.target.value })}
            />
            <Input
              label="End Date"
              type="date"
              value={dateRange.end}
              onChange={e => setDateRange({ ...dateRange, end: e.target.value })}
            />
          </div>

          <Select
            label="Export Format"
            options={[
              { value: 'pdf', label: 'PDF Document' },
              { value: 'excel', label: 'Excel Spreadsheet' },
              { value: 'csv', label: 'CSV File' },
            ]}
            value={format}
            onChange={e => setFormat(e.target.value)}
          />

          <div className="p-4 bg-gray-50 rounded-xl">
            <p className="text-sm font-medium text-gray-700 mb-2">Report includes:</p>
            <ul className="space-y-1">
              <li className="flex items-center gap-2 text-sm text-gray-600">
                <CheckCircle size={14} className="text-success-500" /> Summary statistics
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-600">
                <CheckCircle size={14} className="text-success-500" /> Detailed data tables
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-600">
                <CheckCircle size={14} className="text-success-500" /> Visual charts
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-600">
                <CheckCircle size={14} className="text-success-500" /> School branding
              </li>
            </ul>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <Button variant="ghost" onClick={() => setShowGenerateModal(false)} fullWidth>
            Cancel
          </Button>
          <Button onClick={handleGenerate} fullWidth loading={generating}>
            <Download size={16} /> Generate Report
          </Button>
        </div>
      </Modal>
    </Layout>
  );
}
