import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import FindTasksPage from './pages/FindTasksPage';
import FindTaskersPage from './pages/FindTaskersPage';
import HowItWorksPage from './pages/HowItWorksPage';
import CustomerDashboardPage from './pages/CustomerDashboardPage';
import AuthPage from './pages/AuthPage';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [pageData, setPageData] = useState(null);
  const [user, setUser] = useState(null);

  // Check for stored user data on app load
  useEffect(() => {
    const storedUser = localStorage.getItem('taskly_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleNavigate = (pageId, data = null) => {
    setCurrentPage(pageId);
    setPageData(data);
  };

  const handleAuthSuccess = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('taskly_user');
    setUser(null);
    setCurrentPage('home');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'find-tasks':
        return <FindTasksPage initialCategory={pageData?.category} />;
      case 'find-taskers':
        return <FindTaskersPage />;
      case 'how-it-works':
        return <HowItWorksPage />;
      case 'dashboard':
        return <CustomerDashboardPage />;
      case 'auth':
        return <AuthPage onNavigate={handleNavigate} onAuthSuccess={handleAuthSuccess} />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="App min-h-screen flex flex-col">
      {currentPage !== 'auth' && (
        <Navigation 
          currentPage={currentPage} 
          onNavigate={handleNavigate}
          user={user}
          onLogout={handleLogout}
        />
      )}
      <main className="flex-1">
        {renderPage()}
      </main>
      {currentPage !== 'auth' && <Footer />}
    </div>
  );
}

export default App;
