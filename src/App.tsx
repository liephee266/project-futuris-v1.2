import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { Navigation } from './components/Navigation';
import { HomePage } from './components/HomePage';
import { AuthPage } from './components/AuthPage';
import { BepcOrientationPage } from './components/BepcOrientationPage';
import { BacOrientationPage } from './components/BacOrientationPage';
import { AnalyzePage } from './components/AnalyzePage';
import { ChatbotPage } from './components/ChatbotPage';
import { ProfilePage } from './components/ProfilePage';
import { HistoryPage } from './components/HistoryPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onPageChange={setCurrentPage} />;
      case 'auth':
        return <AuthPage onPageChange={setCurrentPage} />;
      case 'bepc':
        return <BepcOrientationPage onPageChange={setCurrentPage} />;
      case 'bac':
        return <BacOrientationPage onPageChange={setCurrentPage} />;
      case 'analyze':
        return <AnalyzePage onPageChange={setCurrentPage} />;
      case 'chatbot':
        return <ChatbotPage onPageChange={setCurrentPage} />;
      case 'profile':
        return <ProfilePage onPageChange={setCurrentPage} />;
      case 'history':
        return <HistoryPage onPageChange={setCurrentPage} />;
      default:
        return <HomePage onPageChange={setCurrentPage} />;
    }
  };

  return (
    <AuthProvider>
      <div className="min-h-screen bg-gray-50">
        <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
        {renderPage()}
      </div>
    </AuthProvider>
  );
}

export default App;