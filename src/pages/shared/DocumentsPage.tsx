import { useState, useRef } from 'react';
import {
  Upload, File, FileText, Image, Video, Music, Archive,
  Folder, FolderOpen, Download, Trash2, Eye, Search,
  Plus, Grid, List, MoreVertical, Share2, Clock, HardDrive,
  FilePlus
} from 'lucide-react';
import Layout from '../../components/Layout';
import { Card, Button, Input, Modal, Badge } from '../../components/ui';
import { useAuth } from '../../lib/auth';

interface Document {
  id: string;
  name: string;
  type: 'pdf' | 'doc' | 'image' | 'video' | 'audio' | 'archive' | 'other';
  size: string;
  uploadedAt: string;
  uploadedBy: string;
  folder: string;
  shared: boolean;
}

interface FolderInfo {
  id: string;
  name: string;
  count: number;
}

const folders: FolderInfo[] = [
  { id: 'assignments', name: 'Assignments', count: 24 },
  { id: 'exams', name: 'Examination Papers', count: 18 },
  { id: 'reports', name: 'Reports', count: 31 },
  { id: 'resources', name: 'Teaching Resources', count: 45 },
  { id: 'policies', name: 'School Policies', count: 12 },
  { id: 'media', name: 'Media Files', count: 67 },
];

const documents: Document[] = [
  { id: '1', name: 'Term_2_Exam_Schedule.pdf', type: 'pdf', size: '245 KB', uploadedAt: '2026-07-04', uploadedBy: 'Admin', folder: 'exams', shared: true },
  { id: '2', name: 'Mathematics_Assignment_Grade5.docx', type: 'doc', size: '128 KB', uploadedAt: '2026-07-03', uploadedBy: 'Mrs. Sarah', folder: 'assignments', shared: true },
  { id: '3', name: 'Student_Performance_Report_Q2.pdf', type: 'pdf', size: '1.2 MB', uploadedAt: '2026-07-02', uploadedBy: 'Admin', folder: 'reports', shared: false },
  { id: '4', name: 'Science_Lab_Safety_Guide.pdf', type: 'pdf', size: '567 KB', uploadedAt: '2026-06-28', uploadedBy: 'Mr. David', folder: 'policies', shared: true },
  { id: '5', name: 'Sports_Day_Photos.zip', type: 'archive', size: '45 MB', uploadedAt: '2026-06-25', uploadedBy: 'Admin', folder: 'media', shared: true },
  { id: '6', name: 'Geography_Lesson_Plan.pdf', type: 'pdf', size: '340 KB', uploadedAt: '2026-07-01', uploadedBy: 'Mrs. Wanjiku', folder: 'resources', shared: true },
  { id: '7', name: 'School_Assembly_Video.mp4', type: 'video', size: '128 MB', uploadedAt: '2026-06-20', uploadedBy: 'Admin', folder: 'media', shared: true },
  { id: '8', name: 'Fee_Structure_2026.pdf', type: 'pdf', size: '89 KB', uploadedAt: '2026-01-15', uploadedBy: 'Admin', folder: 'policies', shared: true },
];

const typeIcons: Record<string, React.ReactNode> = {
  pdf: <FileText size={20} className="text-red-500" />,
  doc: <FileText size={20} className="text-blue-500" />,
  image: <Image size={20} className="text-green-500" />,
  video: <Video size={20} className="text-purple-500" />,
  audio: <Music size={20} className="text-pink-500" />,
  archive: <Archive size={20} className="text-yellow-600" />,
  other: <File size={20} className="text-gray-500" />,
};

const typeColors: Record<string, string> = {
  pdf: 'bg-red-100 text-red-700',
  doc: 'bg-blue-100 text-blue-700',
  image: 'bg-green-100 text-green-700',
  video: 'bg-purple-100 text-purple-700',
  audio: 'bg-pink-100 text-pink-700',
  archive: 'bg-yellow-100 text-yellow-700',
  other: 'bg-gray-100 text-gray-700',
};

export default function DocumentsPage() {
  const { user } = useAuth();
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadFiles, setUploadFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const canUpload = ['super_admin', 'school_admin', 'teacher'].includes(user?.role || '');
  const canDelete = ['super_admin', 'school_admin'].includes(user?.role || '');

  const filteredDocs = documents.filter(doc => {
    const matchesFolder = !selectedFolder || doc.folder === selectedFolder;
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFolder && matchesSearch;
  });

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setUploadFiles(prev => [...prev, ...files]);
  };

  const handleUpload = async () => {
    if (uploadFiles.length === 0) return;
    setUploading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setUploadFiles([]);
    setUploading(false);
    setShowUploadModal(false);
  };

  const totalStorage = '2.4 GB';
  const usedStorage = '1.2 GB';
  const usedPercent = 50;

  return (
    <Layout title="Documents" subtitle="Manage files and resources">
      <div className="space-y-6">
        {/* Storage Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                <HardDrive size={22} className="text-primary-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Storage Used</p>
                <p className="text-xl font-bold text-gray-800">{usedStorage} / {totalStorage}</p>
              </div>
            </div>
            <div className="mt-3 h-2 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-primary-600 rounded-full" style={{ width: `${usedPercent}%` }} />
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-success-100 rounded-xl flex items-center justify-center">
                <File size={22} className="text-success-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Files</p>
                <p className="text-xl font-bold text-gray-800">{documents.length}</p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-accent-100 rounded-xl flex items-center justify-center">
                <Folder size={22} className="text-accent-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Folders</p>
                <p className="text-xl font-bold text-gray-800">{folders.length}</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar - Folders */}
          <Card className="lg:w-64 p-4 flex-shrink-0">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-800">Folders</h3>
              {canUpload && (
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-500"
                >
                  <FolderPlus size={16} />
                </button>
              )}
            </div>
            <div className="space-y-1">
              <button
                onClick={() => setSelectedFolder(null)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all ${
                  selectedFolder === null ? 'bg-primary-50 text-primary-700' : 'hover:bg-gray-50 text-gray-600'
                }`}
              >
                <FolderOpen size={18} />
                <span className="font-medium">All Files</span>
                <span className="ml-auto text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full">
                  {documents.length}
                </span>
              </button>
              {folders.map(folder => (
                <button
                  key={folder.id}
                  onClick={() => setSelectedFolder(folder.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all ${
                    selectedFolder === folder.id ? 'bg-primary-50 text-primary-700' : 'hover:bg-gray-50 text-gray-600'
                  }`}
                >
                  <Folder size={18} />
                  <span className="font-medium text-sm truncate">{folder.name}</span>
                  <span className="ml-auto text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full">
                    {folder.count}
                  </span>
                </button>
              ))}
            </div>
          </Card>

          {/* Main Content */}
          <div className="flex-1 space-y-4">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search documents..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div className="flex items-center gap-2">
                <div className="flex bg-gray-100 rounded-lg p-1">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-white shadow-sm text-primary-600' : 'text-gray-500'}`}
                  >
                    <Grid size={18} />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-white shadow-sm text-primary-600' : 'text-gray-500'}`}
                  >
                    <List size={18} />
                  </button>
                </div>
                {canUpload && (
                  <Button onClick={() => setShowUploadModal(true)}>
                    <Upload size={16} /> Upload
                  </Button>
                )}
              </div>
            </div>

            {/* Documents */}
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {filteredDocs.map(doc => (
                  <Card key={doc.id} className="p-4 hover:shadow-md transition-all cursor-pointer group">
                    <div className="flex flex-col items-center text-center">
                      <div className="w-16 h-16 bg-gray-50 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                        {typeIcons[doc.type]}
                      </div>
                      <p className="font-medium text-sm text-gray-800 truncate w-full">{doc.name}</p>
                      <p className="text-xs text-gray-400 mt-1">{doc.size}</p>
                      <div className="flex items-center gap-2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-1.5 bg-gray-100 rounded-lg hover:bg-gray-200">
                          <Eye size={14} className="text-gray-600" />
                        </button>
                        <button className="p-1.5 bg-gray-100 rounded-lg hover:bg-gray-200">
                          <Download size={14} className="text-gray-600" />
                        </button>
                        {canDelete && (
                          <button className="p-1.5 bg-gray-100 rounded-lg hover:bg-error-100">
                            <Trash2 size={14} className="text-error-600" />
                          </button>
                        )}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500">Name</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500">Type</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500">Size</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500">Uploaded</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredDocs.map(doc => (
                      <tr key={doc.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            {typeIcons[doc.type]}
                            <span className="font-medium text-sm text-gray-800">{doc.name}</span>
                            {doc.shared && <Share2 size={12} className="text-primary-500" />}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`text-xs px-2 py-1 rounded-full ${typeColors[doc.type]}`}>
                            {doc.type.toUpperCase()}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-500">{doc.size}</td>
                        <td className="px-4 py-3">
                          <div>
                            <p className="text-sm text-gray-800">{doc.uploadedAt}</p>
                            <p className="text-xs text-gray-400">by {doc.uploadedBy}</p>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1">
                            <button className="p-1.5 hover:bg-gray-100 rounded-lg">
                              <Eye size={16} className="text-gray-500" />
                            </button>
                            <button className="p-1.5 hover:bg-gray-100 rounded-lg">
                              <Download size={16} className="text-gray-500" />
                            </button>
                            {canDelete && (
                              <button className="p-1.5 hover:bg-error-50 rounded-lg">
                                <Trash2 size={16} className="text-error-500" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
            )}
          </div>
        </div>
      </div>

      {/* Upload Modal */}
      <Modal isOpen={showUploadModal} onClose={() => setShowUploadModal(false)} title="Upload Documents">
        <div className="space-y-4">
          <div
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-primary-400 hover:bg-primary-50/30 transition-all cursor-pointer"
          >
            <Upload size={40} className="mx-auto text-gray-400 mb-3" />
            <p className="font-medium text-gray-700">Click to upload or drag and drop</p>
            <p className="text-sm text-gray-500 mt-1">PDF, DOC, Images, Videos up to 50MB</p>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              className="hidden"
              onChange={handleFileSelect}
            />
          </div>

          {uploadFiles.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-700">{uploadFiles.length} file(s) selected:</p>
              {uploadFiles.map((file, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <File size={18} className="text-gray-500" />
                  <span className="text-sm text-gray-700 flex-1 truncate">{file.name}</span>
                  <span className="text-xs text-gray-400">{(file.size / 1024).toFixed(1)} KB</span>
                  <button
                    onClick={() => setUploadFiles(prev => prev.filter((_, idx) => idx !== i))}
                    className="p-1 hover:bg-gray-200 rounded"
                  >
                    <Trash2 size={14} className="text-gray-500" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex gap-3 mt-6">
          <Button variant="ghost" onClick={() => setShowUploadModal(false)} fullWidth>Cancel</Button>
          <Button onClick={handleUpload} fullWidth loading={uploading} disabled={uploadFiles.length === 0}>
            <Upload size={16} /> Upload {uploadFiles.length > 0 && `(${uploadFiles.length})`}
          </Button>
        </div>
      </Modal>
    </Layout>
  );
}
