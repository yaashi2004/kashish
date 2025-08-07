import { Feedback } from '@/types';
import { getScoreColor, getScoreBgColor } from '@/lib/utils';
import { TrendingUp, Award, Target } from 'lucide-react';

interface SummaryProps {
  feedback: Feedback;
}

const Summary = ({ feedback }: SummaryProps) => {
  const { overallScore, atsScore, contentScore, structureScore, suggestions } = feedback;

  const metrics = [
    {
      label: 'ATS Compatibility',
      score: atsScore,
      icon: <Target className="h-5 w-5" />,
      description: 'How well your resume will perform with Applicant Tracking Systems'
    },
    {
      label: 'Content Quality',
      score: contentScore,
      icon: <Award className="h-5 w-5" />,
      description: 'Relevance and impact of your content'
    },
    {
      label: 'Structure',
      score: structureScore,
      icon: <TrendingUp className="h-5 w-5" />,
      description: 'Organization and formatting effectiveness'
    }
  ];

  return (
    <div className="card p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Overall Summary</h2>
      
      {/* Overall Score */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 mb-4">
          <span className="text-2xl font-bold text-white">{overallScore}%</span>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Overall Score</h3>
        <p className="text-gray-600">
          {overallScore >= 80 ? 'Excellent! Your resume is well-optimized.' :
           overallScore >= 60 ? 'Good! There are some areas for improvement.' :
           'Your resume needs significant improvements to be competitive.'}
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {metrics.map((metric, index) => (
          <div key={index} className="text-center p-4 rounded-lg bg-gray-50">
            <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full ${getScoreBgColor(metric.score)} mb-3`}>
              <div className={getScoreColor(metric.score)}>
                {metric.icon}
              </div>
            </div>
            <h4 className="font-semibold text-gray-900 mb-1">{metric.label}</h4>
            <div className={`text-2xl font-bold mb-2 ${getScoreColor(metric.score)}`}>
              {metric.score}%
            </div>
            <p className="text-sm text-gray-600">{metric.description}</p>
          </div>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="mt-8 pt-6 border-t border-gray-200">
        <h4 className="font-semibold text-gray-900 mb-4">Quick Stats</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
          <div className="text-center">
            <div className="text-lg font-bold text-gray-900">{atsScore}%</div>
            <div className="text-gray-600">ATS Score</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-gray-900">{contentScore}%</div>
            <div className="text-gray-600">Content Score</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-gray-900">{suggestions.length}</div>
            <div className="text-gray-600">Suggestions</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Summary; 