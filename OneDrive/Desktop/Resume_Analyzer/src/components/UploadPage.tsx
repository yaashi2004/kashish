import { useState } from 'react';
import { useStore } from '@/lib/store';
import { FileText, Upload, ArrowLeft, Building, Briefcase, File } from 'lucide-react';
import FileUploader from './FileUploader';
import LoadingSpinner from './LoadingSpinner';

const UploadPage = () => {
  const { uploadResume, setCurrentView, isLoading, addNotification } = useStore();
  const [file, setFile] = useState<File | null>(null);
  const [formData, setFormData] = useState({
    jobDetails: ''
  });

  const handleFileSelect = (selectedFile: File | null) => {
    setFile(selectedFile);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!file) {
      addNotification('Please select a resume file to upload.', 'error');
      return;
    }

    if (!formData.jobDetails) {
      addNotification('Please provide job details for better analysis.', 'error');
      return;
    }

    try {
      await uploadResume(file, formData.jobDetails);
      addNotification('Resume uploaded successfully! Starting analysis...', 'success');
    } catch (error) {
      addNotification('Failed to upload resume. Please try again.', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <FileText className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">ElevateCV</span>
            </div>
            
            <button
              onClick={() => setCurrentView('dashboard')}
              className="btn-outline"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Upload Your Resume
          </h1>
          <p className="text-lg text-gray-600">
            Get AI-powered analysis and ATS compatibility feedback for your resume.
          </p>
        </div>

        {/* Upload Form */}
        <div className="card p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* File Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Resume File (PDF)
              </label>
              <FileUploader onFileSelect={handleFileSelect} />
              {file && (
                <div className="mt-3 flex items-center space-x-2 text-sm text-gray-600">
                  <File className="h-4 w-4" />
                  <span>{file.name}</span>
                  <span className="text-gray-400">({(file.size / 1024 / 1024).toFixed(2)} MB)</span>
                </div>
              )}
            </div>

            {/* Job Details */}
            <div>
              <label htmlFor="jobDetails" className="block text-sm font-medium text-gray-700 mb-2">
                Job Details
              </label>
              <textarea
                id="jobDetails"
                name="jobDetails"
                value={formData.jobDetails}
                onChange={handleInputChange}
                required
                rows={6}
                className="textarea"
                placeholder="Paste the job description, company name, and job title here for targeted feedback..."
              />
              <p className="mt-2 text-sm text-gray-500">
                Providing job details helps us give you more specific and relevant feedback.
              </p>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={isLoading || !file}
                className="btn-primary px-8 py-3"
              >
                {isLoading ? (
                  <div className="flex items-center">
                    <LoadingSpinner />
                    <span className="ml-2">Uploading...</span>
                  </div>
                ) : (
                  <div className="flex items-center">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload & Analyze
                  </div>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Tips */}
        <div className="mt-8 card p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Tips for Best Results
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
            <div className="flex items-start space-x-2">
              <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
              <span>Use a PDF format for your resume</span>
            </div>
            <div className="flex items-start space-x-2">
              <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
              <span>Include the complete job description for targeted feedback</span>
            </div>
            <div className="flex items-start space-x-2">
              <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
              <span>Ensure your resume is up-to-date and well-formatted</span>
            </div>
            <div className="flex items-start space-x-2">
              <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
              <span>Our AI will analyze ATS compatibility and provide improvement tips</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadPage; 