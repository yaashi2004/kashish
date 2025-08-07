import { getScoreColor, getScoreBgColor } from '@/lib/utils';
import { Target, CheckCircle, AlertCircle } from 'lucide-react';

interface ATSProps {
  score: number;
  suggestions: string[];
}

const ATS = ({ score, suggestions }: ATSProps) => {
  return (
    <div className="card p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className={`p-2 rounded-lg ${getScoreBgColor(score)}`}>
          <Target className={`h-6 w-6 ${getScoreColor(score)}`} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">ATS Compatibility</h2>
          <p className="text-gray-600">How well your resume will perform with Applicant Tracking Systems</p>
        </div>
      </div>

      {/* Score Display */}
      <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg">
        <div>
          <span className="text-sm font-medium text-gray-600">ATS Score</span>
          <div className={`text-3xl font-bold ${getScoreColor(score)}`}>
            {score}%
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-32 h-3 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full ${
                score >= 80 ? 'bg-green-500' : 
                score >= 60 ? 'bg-yellow-500' : 'bg-red-500'
              }`}
              style={{ width: `${score}%` }}
            />
          </div>
          <span className={`text-sm font-medium ${getScoreColor(score)}`}>
            {score >= 80 ? 'Excellent' : score >= 60 ? 'Good' : 'Needs Work'}
          </span>
        </div>
      </div>

      {/* Suggestions */}
      {suggestions.length > 0 && (
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
              <AlertCircle className="h-5 w-5 text-orange-600 mr-2" />
              Improvement Suggestions
            </h3>
            <div className="space-y-3">
              {suggestions.map((suggestion, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 bg-orange-50 rounded-lg border border-orange-200">
                  <AlertCircle className="h-4 w-4 text-orange-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-orange-800">{suggestion}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ATS Tips */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <h4 className="font-semibold text-blue-900 mb-2">Why ATS Compatibility Matters</h4>
        <p className="text-sm text-blue-800">
          Most companies use Applicant Tracking Systems (ATS) to filter resumes before human review. 
          ATS-friendly resumes use standard formatting, relevant keywords, and clear section headers 
          to ensure they pass through automated screening.
        </p>
      </div>
    </div>
  );
};

export default ATS; 