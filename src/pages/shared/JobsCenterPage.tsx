import { useState } from 'react';
import {
  Briefcase, Search, MapPin, Calendar, Building2, ChevronRight,
  FileText, Upload, Clock, CheckCircle, XCircle, AlertCircle,
  DollarSign, Users, BookOpen, Eye, Send
} from 'lucide-react';
import Layout from '../../components/Layout';
import { Card, Button, Input, Select, Badge, Modal } from '../../components/ui';
import { useAuth } from '../../lib/auth';

interface JobVacancy {
  id: string;
  schoolName: string;
  schoolLogo: string;
  location: string;
  subjects: string[];
  title: string;
  type: 'full_time' | 'part_time' | 'contract';
  salary: string;
  deadline: string;
  description: string;
  requirements: string[];
  experience: string;
  posted: string;
}

interface JobApplication {
  id: string;
  jobId: string;
  schoolName: string;
  position: string;
  appliedDate: string;
  status: 'submitted' | 'shortlisted' | 'interview' | 'offered' | 'rejected';
  stage: string;
}

const vacancies: JobVacancy[] = [
  {
    id: '1',
    schoolName: 'Nairobi Academy',
    schoolLogo: 'NA',
    location: 'Nairobi',
    subjects: ['Mathematics', 'Physics'],
    title: 'Senior Mathematics Teacher',
    type: 'full_time',
    salary: 'KSh 45,000 - 60,000',
    deadline: '2026-07-20',
    description: 'We are looking for an experienced Mathematics teacher to join our faculty and contribute to our STEM program.',
    requirements: ['B.Ed in Mathematics', '5+ years teaching experience', 'CBC curriculum knowledge', 'TSC registration'],
    experience: '5+ years',
    posted: '2026-07-01',
  },
  {
    id: '2',
    schoolName: 'Mombasa Primary School',
    schoolLogo: 'MPS',
    location: 'Mombasa',
    subjects: ['Swahili', 'Social Studies'],
    title: 'Primary School Teacher',
    type: 'full_time',
    salary: 'KSh 35,000 - 45,000',
    deadline: '2026-07-15',
    description: 'Join our dedicated team of primary educators in delivering quality CBC education.',
    requirements: ['P1 Certificate or Diploma', '2+ years experience', 'Passion for primary education', 'Good communication skills'],
    experience: '2+ years',
    posted: '2026-06-25',
  },
  {
    id: '3',
    schoolName: 'Kisumu High School',
    schoolLogo: 'KHS',
    location: 'Kisumu',
    subjects: ['Chemistry', 'Biology'],
    title: 'Science Teacher',
    type: 'full_time',
    salary: 'KSh 50,000 - 70,000',
    deadline: '2026-07-25',
    description: 'Experienced science teacher needed for our junior secondary transition program.',
    requirements: ['B.Ed in Science', 'CBC training', 'Laboratory experience', 'Team player'],
    experience: '3+ years',
    posted: '2026-07-02',
  },
];

const myJobApplications: JobApplication[] = [
  {
    id: '1',
    jobId: '1',
    schoolName: 'Nairobi Academy',
    position: 'Senior Mathematics Teacher',
    appliedDate: '2026-07-03',
    status: 'shortlisted',
    stage: 'Document Review',
  },
  {
    id: '2',
    jobId: '2',
    schoolName: 'Mombasa Primary School',
    position: 'Primary School Teacher',
    appliedDate: '2026-06-28',
    status: 'interview',
    stage: 'Interview Scheduled - July 10',
  },
];

const statusConfig = {
  submitted: { color: 'bg-gray-100 text-gray-700', label: 'Submitted', icon: <Send size={14} /> },
  shortlisted: { color: 'bg-primary-100 text-primary-700', label: 'Shortlisted', icon: <CheckCircle size={14} /> },
  interview: { color: 'bg-warning-100 text-warning-700', label: 'Interview', icon: <Calendar size={14} /> },
  offered: { color: 'bg-success-100 text-success-700', label: 'Offered', icon: <CheckCircle size={14} /> },
  rejected: { color: 'bg-error-100 text-error-700', label: 'Not Selected', icon: <XCircle size={14} /> },
};

const typeConfig = {
  full_time: { color: 'bg-success-100 text-success-700', label: 'Full Time' },
  part_time: { color: 'bg-warning-100 text-warning-700', label: 'Part Time' },
  contract: { color: 'bg-primary-100 text-primary-700', label: 'Contract' },
};

export default function JobsCenterPage() {
  const { user } = useAuth();
  const [view, setView] = useState<'browse' | 'applications'>('browse');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedJob, setSelectedJob] = useState<JobVacancy | null>(null);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [uploadedDocs, setUploadedDocs] = useState<File[]>([]);
  const [applying, setApplying] = useState(false);

  const filteredVacancies = vacancies.filter(v =>
    v.schoolName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    v.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    v.subjects.some(s => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
    v.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleApply = async () => {
    setApplying(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setShowApplyModal(false);
    setApplying(false);
    setSelectedJob(null);
    setCoverLetter('');
    setUploadedDocs([]);
  };

  const totalOpenPositions = vacancies.reduce((sum, v) => sum + v.subjects.length, 0);

  return (
    <Layout title="Teaching Jobs" subtitle="Find teaching opportunities across Kenya">
      <div className="space-y-6">
        {/* Tabs */}
        <div className="flex gap-2">
          <button
            onClick={() => setView('browse')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              view === 'browse' ? 'bg-primary-600 text-white' : 'bg-white border border-gray-200 text-gray-600'
            }`}
          >
            Browse Vacancies
          </button>
          <button
            onClick={() => setView('applications')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
              view === 'applications' ? 'bg-primary-600 text-white' : 'bg-white border border-gray-200 text-gray-600'
            }`}
          >
            My Applications
            <span className="bg-primary-100 text-primary-700 px-2 py-0.5 rounded-full text-xs">
              {myJobApplications.length}
            </span>
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="p-4 bg-gradient-to-br from-primary-50 to-primary-100 border-primary-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
                <Briefcase size={18} className="text-white" />
              </div>
              <div>
                <p className="text-xl font-bold text-primary-700">{vacancies.length}</p>
                <p className="text-xs text-primary-600">Open Positions</p>
              </div>
            </div>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-success-50 to-success-100 border-success-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-success-600 rounded-xl flex items-center justify-center">
                <CheckCircle size={18} className="text-white" />
              </div>
              <div>
                <p className="text-xl font-bold text-success-700">
                  {myJobApplications.filter(a => a.status === 'interview' || a.status === 'offered').length}
                </p>
                <p className="text-xs text-success-600">Interviews</p>
              </div>
            </div>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-warning-50 to-warning-100 border-warning-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-warning-600 rounded-xl flex items-center justify-center">
                <Clock size={18} className="text-white" />
              </div>
              <div>
                <p className="text-xl font-bold text-warning-700">
                  {myJobApplications.filter(a => a.status === 'submitted' || a.status === 'shortlisted').length}
                </p>
                <p className="text-xs text-warning-600">In Progress</p>
              </div>
            </div>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-accent-50 to-accent-100 border-accent-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-accent-600 rounded-xl flex items-center justify-center">
                <DollarSign size={18} className="text-white" />
              </div>
              <div>
                <p className="text-xl font-bold text-accent-700">{totalOpenPositions}</p>
                <p className="text-xs text-accent-600">Subject Slots</p>
              </div>
            </div>
          </Card>
        </div>

        {view === 'browse' && (
          <>
            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search jobs by school, position, location..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <Select
                options={[
                  { value: 'all', label: 'All Subjects' },
                  { value: 'mathematics', label: 'Mathematics' },
                  { value: 'science', label: 'Science' },
                  { value: 'languages', label: 'Languages' },
                  { value: 'humanities', label: 'Humanities' },
                ]}
                value="all"
                onChange={() => {}}
                className="w-48"
              />
            </div>

            {/* Jobs Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filteredVacancies.map(job => (
                <Card key={job.id} className="p-5 hover:shadow-lg transition-all border border-gray-100">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold">
                      {job.schoolLogo}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold text-gray-800">{job.title}</h3>
                        <span className={`px-2 py-0.5 rounded-full text-xs ${typeConfig[job.type].color}`}>
                          {typeConfig[job.type].label}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 mt-0.5">{job.schoolName}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-500 mt-2">
                        <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
                        <span className="flex items-center gap-1"><DollarSign size={14} /> {job.salary}</span>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {job.subjects.map(subject => (
                          <span key={subject} className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded-full text-xs">
                            {subject}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <p className="text-sm text-gray-600 line-clamp-2">{job.description}</p>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <div className="text-xs text-gray-400">
                      <span className="flex items-center gap-1">
                        <Calendar size={12} /> Deadline: {job.deadline}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="ghost" onClick={() => setSelectedJob(job)}>
                        <Eye size={14} /> Details
                      </Button>
                      <Button size="sm" onClick={() => { setSelectedJob(job); setShowApplyModal(true); }}>
                        Apply Now
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </>
        )}

        {view === 'applications' && (
          <div className="space-y-4">
            {myJobApplications.length === 0 ? (
              <Card className="p-8 text-center">
                <Briefcase size={40} className="mx-auto text-gray-300 mb-4" />
                <h3 className="font-semibold text-gray-800">No Applications Yet</h3>
                <p className="text-sm text-gray-500 mt-1">Browse available teaching positions to apply.</p>
                <Button className="mt-4" onClick={() => setView('browse')}>Browse Vacancies</Button>
              </Card>
            ) : (
              myJobApplications.map(app => (
                <Card key={app.id} className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        app.status === 'offered' ? 'bg-success-100' :
                        app.status === 'rejected' ? 'bg-error-100' :
                        app.status === 'interview' ? 'bg-warning-100' : 'bg-primary-100'
                      }`}>
                        {statusConfig[app.status].icon}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800">{app.position}</h3>
                        <p className="text-sm text-gray-500">{app.schoolName}</p>
                        <div className="flex items-center gap-4 mt-1 text-xs text-gray-400">
                          <span className="flex items-center gap-1">
                            <Calendar size={12} /> Applied: {app.appliedDate}
                          </span>
                          <span className="flex items-center gap-1">
                            <AlertCircle size={12} /> {app.stage}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`px-3 py-1.5 rounded-full text-xs font-medium ${statusConfig[app.status].color}`}>
                        {statusConfig[app.status].label}
                      </span>
                      <Button size="sm" variant="ghost">
                        <Eye size={14} />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        )}
      </div>

      {/* Apply Modal */}
      <Modal isOpen={showApplyModal} onClose={() => setShowApplyModal(false)} title={`Apply for ${selectedJob?.title}`}>
        <div className="space-y-4">
          <div className="p-4 bg-gray-50 rounded-xl">
            <h4 className="font-medium text-gray-800 mb-2">Position Details</h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div><span className="text-gray-500">School:</span> <span className="text-gray-800">{selectedJob?.schoolName}</span></div>
              <div><span className="text-gray-500">Location:</span> <span className="text-gray-800">{selectedJob?.location}</span></div>
              <div><span className="text-gray-500">Salary:</span> <span className="text-gray-800">{selectedJob?.salary}</span></div>
              <div><span className="text-gray-500">Deadline:</span> <span className="text-gray-800">{selectedJob?.deadline}</span></div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Cover Letter</label>
            <textarea
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
              rows={5}
              placeholder="Explain why you're the best fit for this position..."
              value={coverLetter}
              onChange={e => setCoverLetter(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Upload Documents</label>
            <label className="flex items-center gap-2 px-4 py-3 bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl cursor-pointer hover:bg-gray-100 transition-colors">
              <Upload size={18} className="text-gray-400" />
              <span className="text-sm text-gray-600">
                {uploadedDocs.length > 0 ? `${uploadedDocs.length} file(s) selected` : 'Upload CV, Certificates, TSC Certificate'}
              </span>
              <input
                type="file"
                multiple
                accept=".pdf,.doc,.docx"
                className="hidden"
                onChange={e => setUploadedDocs(Array.from(e.target.files || []))}
              />
            </label>
          </div>

          <div className="p-3 bg-primary-50 border border-primary-200 rounded-xl text-sm text-primary-700">
            <strong>Requirements:</strong>
            <ul className="mt-1 list-disc list-inside text-xs">
              {selectedJob?.requirements.map((req, i) => (
                <li key={i}>{req}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <Button variant="ghost" onClick={() => setShowApplyModal(false)} fullWidth>Cancel</Button>
          <Button onClick={handleApply} fullWidth loading={applying}>
            Submit Application
          </Button>
        </div>
      </Modal>
    </Layout>
  );
}
