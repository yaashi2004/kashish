import { useStore } from '@/lib/store';
import { FileText, Building, Briefcase, Calendar, Eye, Trash2 } from 'lucide-react';
import { formatDate, getScoreColor } from '@/lib/utils';
import { Resume } from '@/types';

interface ResumeCardProps {
  resume: Resume;
}

const ResumeCard = ({ resume }: ResumeCardProps) => {
  const { setCurrentView, setCurrentResume, deleteResume, addNotification } = useStore();

  const handleView = () => {
    setCurrentResume(resume);
    setCurrentView('resume');
  };

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this resume?')) {
      try {
        await deleteResume(resume.id);
        addNotification('Your resume has been successfully deleted.', 'success');
      } catch (error) {
        addNotification('Failed to delete resume. Please try again.', 'error');
      }
    }
  };

  const overallScore = resume.feedback?.overallScore || 0;

  return (
    <div className="card p-6 hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
            <FileText className="h-5 w-5 text-primary-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 truncate">
              {resume.fileName}
            </h3>
            <p className="text-sm text-gray-600 flex items-center">
              <Building className="h-3 w-3 mr-1" />
              Resume Analysis
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={handleView}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            title="View Resume"
          >
            <Eye className="h-4 w-4" />
          </button>
          <button
            onClick={handleDelete}
            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Delete Resume"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Details */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center text-sm text-gray-600">
          <Briefcase className="h-3 w-3 mr-2" />
          <span className="truncate">Resume Analysis</span>
        </div>
        <div className="flex items-center text-sm text-gray-600">
          <Calendar className="h-3 w-3 mr-2" />
          <span>Uploaded {formatDate(resume.createdAt)}</span>
        </div>
      </div>

      {/* Score */}
      {resume.feedback && (
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
          <span className="text-sm font-medium text-gray-700">Overall Score</span>
          <div className="flex items-center space-x-2">
            <div className={`text-lg font-bold ${getScoreColor(overallScore)}`}>
              {overallScore}%
            </div>
            <div className="w-12 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full ${
                  overallScore >= 80 ? 'bg-green-500' : 
                  overallScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                }`}
                style={{ width: `${overallScore}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Status */}
      <div className="mt-4">
        {resume.feedback ? (
          <div className="flex items-center text-sm">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2" />
            <span className="text-green-700 font-medium">Analysis Complete</span>
          </div>
        ) : (
          <div className="flex items-center text-sm">
            <div className="w-2 h-2 bg-yellow-500 rounded-full mr-2" />
            <span className="text-yellow-700 font-medium">Pending Analysis</span>
          </div>
        )}
      </div>

      {/* Action Button */}
      <button
        onClick={handleView}
        className="w-full mt-4 btn-outline"
      >
        {resume.feedback ? 'View Analysis' : 'Start Analysis'}
      </button>
    </div>
  );
};

export default ResumeCard; 