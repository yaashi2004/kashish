import { useStore } from '@/lib/store';
import { FileText, ArrowLeft, ExternalLink } from 'lucide-react';
import Summary from './Summary';
import ATS from './ATS';
import Details from './Details';
import LoadingSpinner from './LoadingSpinner';

const ResumePage = () => {
  const { currentResume, setCurrentView, isLoading } = useStore();

  if (isLoading || !currentResume) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Resume Analysis Results
          </h1>
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <span>{currentResume.fileName}</span>
            <span>•</span>
            <span>Resume Analysis</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Resume Preview */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-8">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Resume Preview
                </h3>
                {currentResume.fileUrl && (
                  <a
                    href={currentResume.fileUrl}
                    download={currentResume.fileName}
                    className="btn-outline text-sm"
                  >
                    Download
                  </a>
                )}
              </div>
                             {currentResume.fileUrl ? (
                <div className="relative">
                  <iframe
                    src={currentResume.fileUrl}
                    className="w-full h-96 rounded-lg border shadow-sm"
                    title="Resume Preview"
                  />
                  <a
                    href={currentResume.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-2 right-2 bg-white rounded-full p-2 shadow-md hover:shadow-lg transition-shadow"
                    title="Open original PDF"
                  >
                    <ExternalLink className="h-4 w-4 text-gray-600" />
                  </a>
                  <div className="mt-2 text-center">
                    <a
                      href={currentResume.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary-600 hover:text-primary-700 underline"
                    >
                      Open in new tab if preview doesn't load
                    </a>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-center h-48 bg-gray-100 rounded-lg">
                  <FileText className="h-12 w-12 text-gray-400" />
                </div>
              )}
            </div>
          </div>

          {/* Analysis Results */}
          <div className="lg:col-span-2 space-y-8">
            {currentResume.feedback ? (
              <>
                                 <Summary feedback={currentResume.feedback} />
                 <ATS score={currentResume.feedback.atsScore} suggestions={currentResume.feedback.suggestions} />
                 <Details feedback={currentResume.feedback} />
              </>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Analysis in Progress
                </h3>
                <p className="text-gray-600">
                  Your resume is being analyzed. Please wait...
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumePage; 