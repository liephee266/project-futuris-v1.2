import React from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Home, GraduationCap, School, Brain, MessageCircle, 
  User, History, LogOut, LogIn 
} from 'lucide-react';

interface NavigationProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export function Navigation({ currentPage, onPageChange }: NavigationProps) {
  const { currentUser, logout } = useAuth();

  const navigationItems = [
    { id: 'home', label: 'Accueil', icon: Home, public: true },
    { id: 'bepc', label: 'Orientation BEPC', icon: School, public: true },
    { id: 'bac', label: 'Orientation BAC', icon: GraduationCap, public: true },
    { id: 'analyze', label: 'Analyse', icon: Brain, public: false },
    { id: 'chatbot', label: 'Assistant', icon: MessageCircle, public: true },
    { id: 'profile', label: 'Profil', icon: User, public: false },
    { id: 'history', label: 'Historique', icon: History, public: false }
  ];

  const publicItems = navigationItems.filter(item => item.public || currentUser);

  return (
    <nav className="bg-[#2c3e50] text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <GraduationCap className="h-8 w-8 text-[#3498db]" />
              <span className="text-xl font-bold">Futuris</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-1 ml-8">
              {publicItems.map(item => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => onPageChange(item.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
                      currentPage === item.id 
                        ? 'bg-[#3498db] text-white' 
                        : 'text-gray-300 hover:bg-[#34495e] hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {currentUser ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-300">
                  Bonjour, {currentUser.prenom}
                </span>
                <button
                  onClick={logout}
                  className="flex items-center space-x-2 px-4 py-2 bg-[#e74c3c] hover:bg-red-600 rounded-md transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Déconnexion</span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => onPageChange('auth')}
                className="flex items-center space-x-2 px-4 py-2 bg-[#3498db] hover:bg-blue-600 rounded-md transition-colors"
              >
                <LogIn className="h-4 w-4" />
                <span>Connexion</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile menu */}
        <div className="md:hidden pb-4">
          <div className="flex flex-wrap gap-2">
            {publicItems.map(item => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onPageChange(item.id)}
                  className={`flex items-center space-x-1 px-3 py-1 rounded text-sm transition-colors ${
                    currentPage === item.id 
                      ? 'bg-[#3498db] text-white' 
                      : 'text-gray-300 hover:bg-[#34495e] hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}