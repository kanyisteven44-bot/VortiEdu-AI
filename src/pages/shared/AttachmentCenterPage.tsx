import { useState } from 'react';
import {
  Award, Search, MapPin, Calendar, Building2, ChevronRight,
  FileText, Upload, Clock, CheckCircle, XCircle, AlertCircle,
  Filter, Briefcase, Eye
} from 'lucide-react';
import Layout from '../../components/Layout';
import { Card, Button, Input, Select, Badge, Modal } from '../../components/ui';
import { useAuth } from '../../lib/auth';

interface AttachmentPosition {
  id: string;
  schoolName: string;
  schoolLogo: string;
  location: string;
  subjects: string[];
  duration: string;
  startDate: string;
  endDate: string;
  slots: number;
  applied: number;
  description: string;
  requirements: string[];
  status: 'open' | 'closing_soon' | 'closed';
}

interface Application {
  id: string;
  positionId: string;
  schoolName: string;
  position: string;
  appliedDate: string;
  status: 'pending' | 'reviewing' | 'accepted' | 'rejected';
  documents: string[];
}

const positions: AttachmentPosition[] = [
  {
    id: '1',
    schoolName: 'Sunshine Academy',
    schoolLogo: 'SA',
    location: 'Nairobi',
    subjects: ['Mathematics', 'Science'],
    duration: '3 months',
    startDate: '2026-08-01',
    endDate: '2026-10-31',
    slots: 5,
    applied: 23,
    description: 'Join our teaching team for a hands-on attachment experience with mentorship from experienced educators.',
    requirements: ['Currently pursuing Education degree', 'Good communication skills', 'Passion for teaching'],
    status: 'open',
  },
  {
    id: '2',
    schoolName: 'Mombasa International School',
    schoolLogo: 'MIS',
    location: 'Mombasa',
    subjects: ['English', 'Kiswahili'],
    duration: '4 months',
    startDate: '2026-09-01',
    endDate: '2026-12-31',
    slots: 3,
    applied: 18,
    description: 'Experience teaching in a multicultural environment with students from diverse backgrounds.',
    requirements: ['University student in Education', 'Strong language skills', 'Willingness to learn'],
    status: 'open',
  },
  {
    id: '3',
    schoolName: 'Kisumu Boys High School',
    schoolLogo: 'KBHS',
    location: 'Kisumu',
    subjects: ['Physics', 'Chemistry'],
    duration: '3 months',
    startDate: '2026-07-15',
    endDate: '2026-10-15',
    slots: 2,
    applied: 45,
    description: 'Science teaching attachment with access to well-equipped laboratories.',
    requirements: ['Science Education student', 'Lab experience preferred', 'Available full-time'],
    status: 'closing_soon',
  },
];

const myApplications: Application[] = [
  {
    id: '1',
    positionId: '1',
    schoolName: 'Sunshine Academy',
    position: 'Mathematics & Science',
    appliedDate: '2026-06-28',
    status: 'reviewing',
    documents: ['CV.pdf', 'Application Letter.pdf'],
  },
  {
    id: '2',
    positionId: '2',
    schoolName: 'Mombasa International School',
    position: 'Languages',
    appliedDate: '2026-06-20',
    status: 'accepted',
    documents: ['CV.pdf', 'Application Letter.pdf', 'Recommendation.pdf'],
  },
];

const statusConfig = {
  pending: { color: 'bg-warning-100 text-warning-700', label: 'Pending Review', icon: <Clock size={14} /> },
  reviewing: { color: 'bg-primary-100 text-primary-700', label: 'Under Review', icon: <AlertCircle size={14} /> },
  accepted: { color: 'bg-success-100 text-success-700', label: 'Accepted', icon: <CheckCircle size={14} /> },
  rejected: { color: 'bg-error-100 text-error-700', label: 'Not Selected', icon: <XCircle size={14} /> },
};

export default function AttachmentCenterPage() {
  const { user } = useAuth();
  const [view, setView] = useState<'browse' | 'applications'>('browse');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPosition, setSelectedPosition] = useState<AttachmentPosition | null>(null);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [uploadedDocs, setUploadedDocs] = useState<File[]>([]);
  const [applying, setApplying] = useState(false);

  const filteredPositions = positions.filter(p =>
    p.schoolName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.subjects.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleApply = async () => {
    setApplying(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setShowApplyModal(false);
    setApplying(false);
    setSelectedPosition(null);
    setCoverLetter('');
    setUploadedDocs([]);
  };

  return (
    <Layout title="Attachment Center" subtitle="Find university attachment opportunities">
      <div className="space-y-6">
        {/* Tabs */}
        <div className="flex gap-2">
          <button
            onClick={() => setView('browse')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              view === 'browse' ? 'bg-primary-600 text-white' : 'bg-white border border-gray-200 text-gray-600'
            }`}
          >
            Browse Positions
          </button>
          <button
            onClick={() => setView('applications')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
              view === 'applications' ? 'bg-primary-600 text-white' : 'bg-white border border-gray-200 text-gray-600'
            }`}
          >
            My Applications
            <span className="bg-primary-100 text-primary-700 px-2 py-0.5 rounded-full text-xs">
              {myApplications.length}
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
                <p className="text-xl font-bold text-primary-700">{positions.length}</p>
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
                  {myApplications.filter(a => a.status === 'accepted').length}
                </p>
                <p className="text-xs text-success-600">Accepted</p>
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
                  {myApplications.filter(a => a.status === 'pending' || a.status === 'reviewing').length}
                </p>
                <p className="text-xs text-warning-600">Pending</p>
              </div>
            </div>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-accent-50 to-accent-100 border-accent-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-accent-600 rounded-xl flex items-center justify-center">
                <Award size={18} className="text-white" />
              </div>
              <div>
                <p className="text-xl font-bold text-accent-700">{positions.reduce((sum, p) => sum + p.slots, 0)}</p>
                <p className="text-xs text-accent-600">Total Slots</p>
              </div>
            </div>
          </Card>
        </div>

        {view === 'browse' && (
          <>
            {/* Search */}
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search by school, location, or subject..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            {/* Positions Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filteredPositions.map(position => (
                <Card key={position.id} className="p-5 hover:shadow-lg transition-all border border-gray-100">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold">
                      {position.schoolLogo}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-gray-800">{position.schoolName}</h3>
                        {position.status === 'closing_soon' && (
                          <Badge variant="warning" size="sm">Closing Soon</Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                        <span className="flex items-center gap-1"><MapPin size={14} /> {position.location}</span>
                        <span className="flex items-center gap-1"><Clock size={14} /> {position.duration}</span>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {position.subjects.map(subject => (
                          <span key={subject} className="px-2 py-0.5 bg-primary-100 text-primary-700 rounded-full text-xs">
                            {subject}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <p className="text-sm text-gray-600 line-clamp-2">{position.description}</p>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <div className="text-sm text-gray-500">
                      <span className="font-medium text-primary-600">{position.applied}</span> applied / {position.slots} slots
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="ghost" onClick={() => setSelectedPosition(position)}>
                        <Eye size={14} /> Details
                      </Button>
                      <Button size="sm" onClick={() => { setSelectedPosition(position); setShowApplyModal(true); }}>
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
            {myApplications.length === 0 ? (
              <Card className="p-8 text-center">
                <Award size={40} className="mx-auto text-gray-300 mb-4" />
                <h3 className="font-semibold text-gray-800">No Applications Yet</h3>
                <p className="text-sm text-gray-500 mt-1">Browse available positions to apply for attachments.</p>
                <Button className="mt-4" onClick={() => setView('browse')}>Browse Positions</Button>
              </Card>
            ) : (
              myApplications.map(app => (
                <Card key={app.id} className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        app.status === 'accepted' ? 'bg-success-100' :
                        app.status === 'rejected' ? 'bg-error-100' : 'bg-primary-100'
                      }`}>
                        {statusConfig[app.status].icon}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800">{app.schoolName}</h3>
                        <p className="text-sm text-gray-500">{app.position}</p>
                        <div className="flex items-center gap-4 mt-1 text-xs text-gray-400">
                          <span className="flex items-center gap-1">
                            <Calendar size={12} /> Applied: {app.appliedDate}
                          </span>
                          <span className="flex items-center gap-1">
                            <FileText size={12} /> {app.documents.length} documents
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`px-3 py-1.5 rounded-full text-xs font-medium ${statusConfig[app.status].color}`}>
                        {statusConfig[app.status].label}
                      </span>
                      <Button size="sm" variant="ghost" onClick={() => console.log('View details')}>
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
      <Modal isOpen={showApplyModal} onClose={() => setShowApplyModal(false)} title={`Apply to ${selectedPosition?.schoolName}`}>
        <div className="space-y-4">
          <div className="p-4 bg-gray-50 rounded-xl">
            <h4 className="font-medium text-gray-800 mb-2">Position Details</h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div><span className="text-gray-500">School:</span> <span className="text-gray-800">{selectedPosition?.schoolName}</span></div>
              <div><span className="text-gray-500">Location:</span> <span className="text-gray-800">{selectedPosition?.location}</span></div>
              <div><span className="text-gray-500">Duration:</span> <span className="text-gray-800">{selectedPosition?.duration}</span></div>
              <div><span className="text-gray-500">Subjects:</span> <span className="text-gray-800">{selectedPosition?.subjects.join(', ')}</span></div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Cover Letter</label>
            <textarea
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
              rows={4}
              placeholder="Tell us why you're interested in this attachment..."
              value={coverLetter}
              onChange={e => setCoverLetter(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Additional Documents</label>
            <label className="flex items-center gap-2 px-4 py-3 bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl cursor-pointer hover:bg-gray-100 transition-colors">
              <Upload size={18} className="text-gray-400" />
              <span className="text-sm text-gray-600">
                {uploadedDocs.length > 0 ? `${uploadedDocs.length} file(s) selected` : 'Upload documents (CV, Recommendation)'}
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
              {selectedPosition?.requirements.map((req, i) => (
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
