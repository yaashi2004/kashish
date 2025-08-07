import { useEffect } from 'react';
import { useStore } from '@/lib/store';
import LandingPage from '@/components/LandingPage';
import AuthPage from '@/components/AuthPage';
import Dashboard from '@/components/Dashboard';
import UploadPage from '@/components/UploadPage';
import AnalysisPage from '@/components/AnalysisPage';
import ResumePage from '@/components/ResumePage';
import NotificationContainer from '@/components/NotificationContainer';
import LoadingSpinner from '@/components/LoadingSpinner';

function App() {
  const { 
    currentView, 
    isLoading, 
    isAuthenticated, 
    initAuth,
    error 
  } = useStore();

  useEffect(() => {
    initAuth();
  }, [initAuth]);

  // Update document title with icon emoji
  useEffect(() => {
    document.title = 'ElevateCV - Smart Resume Analysis';
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <NotificationContainer />
      
      {error && (
        <div className="fixed top-4 right-4 z-50 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      {currentView === 'landing' && <LandingPage />}
      {currentView === 'auth' && <AuthPage />}
      {currentView === 'dashboard' && isAuthenticated && <Dashboard />}
      {currentView === 'upload' && isAuthenticated && <UploadPage />}
      {currentView === 'analysis' && isAuthenticated && <AnalysisPage />}
      {currentView === 'resume' && isAuthenticated && <ResumePage />}
    </div>
  );
}

export default App; 