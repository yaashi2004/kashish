import { useEffect } from 'react';
import { useStore } from '@/lib/store';
import { FileText, ArrowLeft, Brain, BarChart3, CheckCircle } from 'lucide-react';
import LoadingSpinner from './LoadingSpinner';

const AnalysisPage = () => {
  const { currentResume, setCurrentView } = useStore();

  useEffect(() => {
    // Analysis is handled automatically in the store when resume is uploaded
    // This component just shows the progress
    
    // Redirect to resume page when analysis is complete
    if (currentResume?.feedback) {
      const timer = setTimeout(() => {
        setCurrentView('resume');
      }, 2000); // Wait 2 seconds to show completion message
      
      return () => clearTimeout(timer);
    }
  }, [currentResume, setCurrentView]);

  const analysisSteps = [
    {
      title: 'Processing Resume',
      description: 'Converting and analyzing your document',
      icon: <FileText className="h-5 w-5" />,
      completed: true
    },
    {
      title: 'AI Analysis',
      description: 'Evaluating content, structure, and ATS compatibility',
      icon: <Brain className="h-5 w-5" />,
      completed: currentResume?.feedback !== null
    },
    {
      title: 'Generating Report',
      description: 'Creating detailed feedback and recommendations',
      icon: <BarChart3 className="h-5 w-5" />,
      completed: currentResume?.feedback !== null
    }
  ];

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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Analyzing Your Resume
          </h1>
          <p className="text-lg text-gray-600">
            Our AI is evaluating your resume for ATS compatibility and providing detailed feedback.
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Resume Preview */}
          <div className="lg:order-1">
            <div className="card p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Resume Preview
                </h3>
                {currentResume?.fileUrl && (
                  <a
                    href={currentResume.fileUrl}
                    download={currentResume.fileName}
                    className="btn-outline text-sm"
                  >
                    Download
                  </a>
                )}
              </div>
              {currentResume?.fileUrl ? (
                <div className="border rounded-lg overflow-hidden">
                  <iframe
                    src={currentResume.fileUrl}
                    className="w-full h-96"
                    title="Resume Preview"
                  />
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <FileText className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>Resume preview not available</p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Analysis Progress */}
          <div className="lg:order-2">

        {/* Analysis Progress */}
        <div className="card p-8 mb-8">
          <div className="space-y-6">
            {analysisSteps.map((step, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className={`
                  flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center
                  ${step.completed 
                    ? 'bg-green-100 text-green-600' 
                    : 'bg-gray-100 text-gray-400'
                  }
                `}>
                  {step.completed ? (
                    <CheckCircle className="h-5 w-5" />
                  ) : (
                    step.icon
                  )}
                </div>
                <div className="flex-1">
                  <h3 className={`font-medium ${step.completed ? 'text-gray-900' : 'text-gray-700'}`}>
                    {step.title}
                  </h3>
                  <p className={`text-sm ${step.completed ? 'text-gray-600' : 'text-gray-500'}`}>
                    {step.description}
                  </p>
                </div>
                {!step.completed && index === 1 && (
                  <div className="flex-shrink-0">
                    <LoadingSpinner />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Current Status */}
        <div className="text-center">
          <div className="inline-flex items-center space-x-2 text-gray-600">
            <div className="animate-pulse-slow">
              <Brain className="h-5 w-5 text-primary-600" />
            </div>
            <span className="text-lg">
              {currentResume?.feedback 
                ? 'Analysis complete! Redirecting to results...' 
                : 'AI is analyzing your resume...'
              }
            </span>
          </div>
          

        </div>

          </div>
        </div>

        {/* Tips - Full Width */}
        <div className="mt-12 card p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            What We're Analyzing
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
            <div className="flex items-start space-x-2">
              <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
              <span>ATS compatibility and keyword optimization</span>
            </div>
            <div className="flex items-start space-x-2">
              <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
              <span>Content relevance and impact</span>
            </div>
            <div className="flex items-start space-x-2">
              <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
              <span>Structure and formatting</span>
            </div>
            <div className="flex items-start space-x-2">
              <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
              <span>Skills alignment with job requirements</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisPage; 