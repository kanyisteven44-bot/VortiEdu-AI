import { useState, useRef } from 'react';
import {
  Upload, FileText, FileSpreadsheet, CheckCircle, AlertCircle, Database,
  Users, GraduationCap, BookOpen, DollarSign, Clock, ChevronRight,
  ChevronLeft, Download, X, Loader2, FileDown, Trash2
} from 'lucide-react';
import Layout from '../../components/Layout';
import { Card, Button, Badge, Modal } from '../../components/ui';
import { useAuth } from '../../lib/auth';

interface ImportFile {
  id: string;
  file: File;
  type: 'students' | 'teachers' | 'parents' | 'fees' | 'classes' | 'subjects' | 'attendance' | 'results';
  status: 'pending' | 'analyzing' | 'preview' | 'importing' | 'completed' | 'error';
  records: number;
  valid: number;
  errors: number;
  warnings: number;
  preview?: any[];
  errorDetails?: string[];
}

const importTypes = [
  { id: 'students', label: 'Students', icon: <GraduationCap size={20} />, color: 'text-primary-600 bg-primary-100', template: 'students_template.xlsx' },
  { id: 'teachers', label: 'Teachers', icon: <Users size={20} />, color: 'text-secondary-600 bg-secondary-100', template: 'teachers_template.xlsx' },
  { id: 'parents', label: 'Parents', icon: <Users size={20} />, color: 'text-accent-600 bg-accent-100', template: 'parents_template.xlsx' },
  { id: 'fees', label: 'Fee Records', icon: <DollarSign size={20} />, color: 'text-warning-600 bg-warning-100', template: 'fees_template.xlsx' },
  { id: 'classes', label: 'Classes & Streams', icon: <BookOpen size={20} />, color: 'text-success-600 bg-success-100', template: 'classes_template.xlsx' },
  { id: 'subjects', label: 'Subjects', icon: <FileText size={20} />, color: 'text-error-600 bg-error-100', template: 'subjects_template.xlsx' },
  { id: 'attendance', label: 'Attendance History', icon: <Clock size={20} />, color: 'text-blue-600 bg-blue-100', template: 'attendance_template.xlsx' },
  { id: 'results', label: 'Exam Results', icon: <FileSpreadsheet size={20} />, color: 'text-purple-600 bg-purple-100', template: 'results_template.xlsx' },
];

export default function MigrationCenterPage() {
  const { user } = useAuth();
  const [step, setStep] = useState(1);
  const [importFiles, setImportFiles] = useState<ImportFile[]>([]);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const canImport = ['super_admin', 'school_admin'].includes(user?.role || '');

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!selectedType || files.length === 0) return;

    setIsAnalyzing(true);

    const newFiles: ImportFile[] = files.map(file => ({
      id: Date.now().toString() + Math.random(),
      file,
      type: selectedType as ImportFile['type'],
      status: 'analyzing',
      records: 0,
      valid: 0,
      errors: 0,
      warnings: 0,
    }));

    setImportFiles(prev => [...prev, ...newFiles]);

    // Simulate analysis
    await new Promise(resolve => setTimeout(resolve, 2000));

    setImportFiles(prev => prev.map(f => {
      if (newFiles.find(nf => nf.id === f.id)) {
        const records = Math.floor(Math.random() * 150) + 20;
        const errors = Math.floor(Math.random() * 10);
        const warnings = Math.floor(Math.random() * 15);
        return {
          ...f,
          status: 'preview' as const,
          records,
          valid: records - errors,
          errors,
          warnings,
          preview: generatePreview(f.type, 3),
        };
      }
      return f;
    }));

    setIsAnalyzing(false);
  };

  const generatePreview = (type: string, count: number) => {
    const previews: Record<string, any[]> = {
      students: [
        { name: 'John Kamau', admission: 'ADM001', class: 'Grade 5A', gender: 'Male' },
        { name: 'Mary Wanjiku', admission: 'ADM002', class: 'Grade 5B', gender: 'Female' },
        { name: 'Peter Ochieng', admission: 'ADM003', class: 'Grade 6A', gender: 'Male' },
      ],
      teachers: [
        { name: 'Mrs. Sarah Njoki', id: 'T001', subjects: 'Math, Science', qualification: 'B.Ed' },
        { name: 'Mr. David Kimani', id: 'T002', subjects: 'English, Kiswahili', qualification: 'Diploma' },
      ],
    };
    return previews[type] || [];
  };

  const handleImport = async (fileId: string) => {
    setIsImporting(true);
    setImportFiles(prev => prev.map(f => f.id === fileId ? { ...f, status: 'importing' } : f));

    await new Promise(resolve => setTimeout(resolve, 3000));

    setImportFiles(prev => prev.map(f =>
      f.id === fileId ? { ...f, status: 'completed' } : f
    ));

    setIsImporting(false);
  };

  const handleRemoveFile = (fileId: string) => {
    setImportFiles(prev => prev.filter(f => f.id !== fileId));
  };

  const downloadTemplate = (typeId: string) => {
    console.log('Downloading template for:', typeId);
  };

  const completedCount = importFiles.filter(f => f.status === 'completed').length;
  const totalRecords = importFiles.reduce((sum, f) => sum + f.valid, 0);

  return (
    <Layout title="Migration Center" subtitle="Import your school data into VortiEdu AI">
      <div className="space-y-6">
        {/* Progress */}
        {step > 1 && (
          <div className="flex items-center justify-center gap-2 mb-6">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm ${
                  step >= s ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-400'
                }`}>
                  {step > s ? <CheckCircle size={14} /> : s}
                </div>
                {s < 4 && <div className={`w-16 h-0.5 ${step > s ? 'bg-primary-600' : 'bg-gray-200'}`} />}
              </div>
            ))}
          </div>
        )}

        {/* Step 1: Welcome */}
        {step === 1 && (
          <div className="max-w-3xl mx-auto">
            <Card className="p-8 text-center">
              <div className="w-20 h-20 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Database size={40} className="text-primary-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-3">Welcome to Migration Center</h2>
              <p className="text-gray-600 mb-6 max-w-lg mx-auto">
                Moving from another system? VortiEdu AI makes it easy to import your existing data.
                Follow the steps below to transfer your records smoothly.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                {[
                  { icon: <FileDown size={24} />, title: 'Download Templates', desc: 'Get Excel templates for your data' },
                  { icon: <Upload size={24} />, title: 'Upload Files', desc: 'Upload your completed templates' },
                  { icon: <CheckCircle size={24} />, title: 'Review & Import', desc: 'Preview data and import' },
                ].map((item, i) => (
                  <div key={i} className="p-4 bg-gray-50 rounded-xl text-center">
                    <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                      {item.icon}
                    </div>
                    <h3 className="font-semibold text-gray-800">{item.title}</h3>
                    <p className="text-sm text-gray-500 mt-1">{item.desc}</p>
                  </div>
                ))}
              </div>

              <Button size="lg" onClick={() => setStep(2)}>
                Start Migration <ChevronRight size={18} />
              </Button>
            </Card>
          </div>
        )}

        {/* Step 2: Select Data Type & Upload */}
        {step === 2 && (
          <div className="space-y-6">
            {/* Supported Data Types */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-4">Select Data Type to Import</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {importTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setSelectedType(type.id)}
                    className={`p-4 rounded-xl border-2 text-center transition-all ${
                      selectedType === type.id
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300 bg-white'
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-xl ${type.color} flex items-center justify-center mx-auto mb-2`}>
                      {type.icon}
                    </div>
                    <p className="font-medium text-gray-800 text-sm">{type.label}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Upload Area */}
            {selectedType && (
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-800">Upload {importTypes.find(t => t.id === selectedType)?.label}</h3>
                  <Button size="sm" variant="ghost" onClick={() => downloadTemplate(selectedType)}>
                    <Download size={14} /> Download Template
                  </Button>
                </div>

                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-primary-400 hover:bg-primary-50/30 transition-all cursor-pointer"
                >
                  <Upload size={40} className="mx-auto text-gray-400 mb-4" />
                  <p className="font-medium text-gray-700">Click to upload or drag and drop</p>
                  <p className="text-sm text-gray-500 mt-1">Excel (.xlsx, .xls) or CSV files</p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".xlsx,.xls,.csv"
                    multiple
                    className="hidden"
                    onChange={handleFileSelect}
                  />
                </div>

                {/* Uploaded Files */}
                {importFiles.length > 0 && (
                  <div className="mt-6 space-y-3">
                    <h4 className="font-medium text-gray-800">Uploaded Files</h4>
                    {importFiles.map((importFile) => (
                      <div key={importFile.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                        <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                          <FileSpreadsheet size={20} className="text-primary-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-gray-800 truncate">{importFile.file.name}</p>
                          <div className="flex items-center gap-4 text-xs text-gray-500 mt-1">
                            <span>{importFile.type}</span>
                            {importFile.status === 'preview' && (
                              <>
                                <span className="text-success-600">{importFile.valid} valid</span>
                                {importFile.errors > 0 && (
                                  <span className="text-error-600">{importFile.errors} errors</span>
                                )}
                                {importFile.warnings > 0 && (
                                  <span className="text-warning-600">{importFile.warnings} warnings</span>
                                )}
                              </>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {importFile.status === 'analyzing' && (
                            <Loader2 className="animate-spin text-primary-600" size={18} />
                          )}
                          {importFile.status === 'preview' && (
                            <Button size="sm" onClick={() => handleImport(importFile.id)}>
                              Import {importFile.valid} Records
                            </Button>
                          )}
                          {importFile.status === 'importing' && (
                            <Loader2 className="animate-spin text-primary-600" size={18} />
                          )}
                          {importFile.status === 'completed' && (
                            <CheckCircle size={18} className="text-success-600" />
                          )}
                          {importFile.status !== 'importing' && importFile.status !== 'completed' && (
                            <button
                              onClick={() => handleRemoveFile(importFile.id)}
                              className="p-2 hover:bg-gray-200 rounded-lg"
                            >
                              <Trash2 size={16} className="text-gray-500" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            )}

            {/* Progress to Next Step */}
            <div className="flex justify-between">
              <Button variant="ghost" onClick={() => setStep(1)}>
                <ChevronLeft size={16} /> Back
              </Button>
              <Button onClick={() => setStep(3)} disabled={importFiles.filter(f => f.status === 'completed').length === 0}>
                Continue <ChevronRight size={16} />
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Summary */}
        {step === 3 && (
          <div className="max-w-3xl mx-auto space-y-6">
            <Card className="p-8 text-center">
              <div className="w-20 h-20 bg-success-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={40} className="text-success-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-3">Import Summary</h2>
              <p className="text-gray-600 mb-6">
                Your data has been imported successfully. Review the summary below.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="p-4 bg-primary-50 rounded-xl text-center">
                  <p className="text-3xl font-bold text-primary-700">{completedCount}</p>
                  <p className="text-sm text-primary-600">Files Imported</p>
                </div>
                <div className="p-4 bg-success-50 rounded-xl text-center">
                  <p className="text-3xl font-bold text-success-700">{totalRecords}</p>
                  <p className="text-sm text-success-600">Records Imported</p>
                </div>
                <div className="p-4 bg-accent-50 rounded-xl text-center">
                  <p className="text-3xl font-bold text-accent-700">
                    {importFiles.filter(f => f.status === 'completed').map(f => f.type).length}
                  </p>
                  <p className="text-sm text-accent-600">Data Types</p>
                </div>
              </div>

              <div className="text-left space-y-2">
                {importFiles.filter(f => f.status === 'completed').map((f, i) => (
                  <div key={f.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <CheckCircle size={16} className="text-success-600" />
                    <span className="text-sm text-gray-700">
                      <strong>{f.type}:</strong> {f.valid} records imported
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            <div className="flex gap-4 justify-center">
              <Button variant="ghost" onClick={() => setStep(2)}>
                Import More Data
              </Button>
              <Button onClick={() => setStep(4)}>
                Complete Migration <ChevronRight size={16} />
              </Button>
            </div>
          </div>
        )}

        {/* Step 4: Complete */}
        {step === 4 && (
          <div className="max-w-2xl mx-auto">
            <Card className="p-8 text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={48} className="text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-3">Migration Complete!</h2>
              <p className="text-gray-600 mb-6">
                Your school data has been successfully migrated to VortiEdu AI.
                You can now access all your records from the dashboard.
              </p>
              <div className="bg-primary-50 border border-primary-200 rounded-xl p-4 text-left mb-6">
                <h4 className="font-semibold text-primary-800 mb-2">Next Steps:</h4>
                <ul className="space-y-2 text-sm text-primary-700">
                  <li className="flex items-center gap-2">
                    <ChevronRight size={14} /> Review imported records in Student Management
                  </li>
                  <li className="flex items-center gap-2">
                    <ChevronRight size={14} /> Set up teacher accounts and permissions
                  </li>
                  <li className="flex items-center gap-2">
                    <ChevronRight size={14} /> Configure timetable and attendance
                  </li>
                  <li className="flex items-center gap-2">
                    <ChevronRight size={14} /> Enable parent portal access
                  </li>
                </ul>
              </div>
              <Button size="lg" onClick={() => window.location.href = '/school-admin'}>
                Go to Dashboard
              </Button>
            </Card>
          </div>
        )}
      </div>
    </Layout>
  );
}
