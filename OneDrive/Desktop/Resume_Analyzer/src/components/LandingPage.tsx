import { useStore } from '@/lib/store';
import { ArrowRight, BarChart3, FileText, Zap } from 'lucide-react';

const LandingPage = () => {
  const { setCurrentView } = useStore();

  const features = [
    {
      icon: <BarChart3 className="h-8 w-8 text-primary-600" />,
      title: 'ATS Compatibility Score',
      description: 'Get instant feedback on how well your resume will perform with Applicant Tracking Systems.'
    },
    {
      icon: <FileText className="h-8 w-8 text-primary-600" />,
      title: 'Detailed Analysis',
      description: 'Receive comprehensive feedback on content, structure, tone, and skills alignment.'
    },
    {
      icon: <Zap className="h-8 w-8 text-primary-600" />,
      title: 'AI-Powered Insights',
      description: 'Leverage advanced AI to get personalized recommendations for improvement.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      {/* Navigation */}
      <nav className="px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <FileText className="h-5 w-5 text-white" />
            </div>
            <span className="text-2xl font-bold gradient-text">ElevateCV</span>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setCurrentView('auth')}
              className="btn-outline"
            >
              Sign In
            </button>
            <button
              onClick={() => setCurrentView('auth')}
              className="btn-primary"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Elevate Your Resume with
            <span className="gradient-text"> AI-Powered</span> Analysis
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Get instant feedback on your resume's ATS compatibility, content quality, and overall effectiveness. 
            Stand out from the crowd with personalized improvement suggestions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setCurrentView('auth')}
              className="btn-primary text-lg px-8 py-4"
            >
              Start Analyzing
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
            <button 
              onClick={() => {
                document.getElementById('features')?.scrollIntoView({ 
                  behavior: 'smooth' 
                });
              }}
              className="btn-outline text-lg px-8 py-4"
            >
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-6 py-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose ElevateCV?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our advanced AI technology provides comprehensive resume analysis to help you land your dream job.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20 gradient-bg">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Resume?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Join thousands of job seekers who have improved their resumes with ElevateCV.
          </p>
          <button
            onClick={() => setCurrentView('auth')}
            className="bg-white text-primary-600 hover:bg-gray-100 btn text-lg px-8 py-4"
          >
            Get Started Free
            <ArrowRight className="ml-2 h-5 w-5" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-6 h-6 bg-primary-600 rounded flex items-center justify-center">
                <FileText className="h-4 w-4 text-white" />
              </div>
              <span className="text-xl font-bold">ElevateCV</span>
            </div>
            <p className="text-gray-400">
              © 2024 ElevateCV. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage; 