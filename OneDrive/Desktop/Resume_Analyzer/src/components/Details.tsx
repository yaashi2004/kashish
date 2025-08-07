import { Feedback } from '@/types';
import { getScoreColor, getScoreBgColor } from '@/lib/utils';
import { MessageSquare, Layout, Award, Target } from 'lucide-react';

interface DetailsProps {
  feedback: Feedback;
}

const Details = ({ feedback }: DetailsProps) => {
  const { atsScore, contentScore, structureScore, suggestions } = feedback;

  const sections = [
    {
      key: 'ats',
      title: 'ATS Compatibility',
      score: atsScore,
      icon: <Target className="h-5 w-5" />,
      description: 'How well your resume will perform with Applicant Tracking Systems'
    },
    {
      key: 'content',
      title: 'Content Quality',
      score: contentScore,
      icon: <Award className="h-5 w-5" />,
      description: 'Relevance and impact of your content'
    },
    {
      key: 'structure',
      title: 'Structure & Format',
      score: structureScore,
      icon: <Layout className="h-5 w-5" />,
      description: 'Organization and visual presentation'
    }
  ];

  return (
    <div className="space-y-6">
      {sections.map((section) => (
        <div key={section.key} className="card p-6">
          {/* Section Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-lg ${getScoreBgColor(section.score)}`}>
                <div className={getScoreColor(section.score)}>
                  {section.icon}
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{section.title}</h3>
                <p className="text-sm text-gray-600">{section.description}</p>
              </div>
            </div>
            <div className="text-right">
              <div className={`text-2xl font-bold ${getScoreColor(section.score)}`}>
                {section.score}%
              </div>
              <div className="text-sm text-gray-600">Score</div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
            <div 
              className={`h-2 rounded-full ${
                section.score >= 80 ? 'bg-green-500' : 
                section.score >= 60 ? 'bg-yellow-500' : 'bg-red-500'
              }`}
              style={{ width: `${section.score}%` }}
            />
          </div>

          {/* Score Description */}
          <div className="text-sm text-gray-600">
            {section.score >= 80 ? 'Excellent performance in this area.' :
             section.score >= 60 ? 'Good performance with room for improvement.' :
             'This area needs significant improvement.'}
          </div>
        </div>
      ))}

      {/* Suggestions Section */}
      {suggestions.length > 0 && (
        <div className="card p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Improvement Suggestions</h3>
          <div className="space-y-3">
            {suggestions.map((suggestion, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-sm text-blue-800">{suggestion}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Details; 