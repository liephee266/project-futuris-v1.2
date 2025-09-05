import React from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  GraduationCap, School, Brain, MessageCircle, 
  Users, Award, MapPin, TrendingUp 
} from 'lucide-react';

interface HomePageProps {
  onPageChange: (page: string) => void;
}

export function HomePage({ onPageChange }: HomePageProps) {
  const { currentUser } = useAuth();

  const features = [
    {
      icon: School,
      title: "Orientation BEPC",
      description: "Découvrez les lycées du Congo-Brazzaville adaptés à votre profil",
      action: () => onPageChange('bepc'),
      color: "bg-green-500"
    },
    {
      icon: GraduationCap,
      title: "Orientation BAC",
      description: "Explorez les universités et filières universitaires disponibles",
      action: () => onPageChange('bac'),
      color: "bg-blue-500"
    },
    {
      icon: Brain,
      title: "Analyse Personnalisée",
      description: "Obtenez des recommandations basées sur vos performances et objectifs",
      action: () => currentUser ? onPageChange('analyze') : onPageChange('auth'),
      color: "bg-purple-500"
    },
    {
      icon: MessageCircle,
      title: "Assistant IA",
      description: "Chattez avec notre assistant d'orientation intelligent",
      action: () => onPageChange('chatbot'),
      color: "bg-orange-500"
    }
  ];

  const stats = [
    { icon: School, value: "9", label: "Établissements référencés" },
    { icon: Users, value: "1000+", label: "Étudiants aidés" },
    { icon: Award, value: "5", label: "Séries du BAC" },
    { icon: MapPin, value: "4", label: "Villes couvertes" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#2c3e50] via-[#34495e] to-[#3498db]">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="container mx-auto px-4 py-20">
          <div className="text-center text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Bienvenue sur <span className="text-[#f39c12]">Futuris</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto">
              Votre plateforme d'orientation scolaire et universitaire adaptée au système éducatif du Congo-Brazzaville
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => currentUser ? onPageChange('analyze') : onPageChange('auth')}
                className="px-8 py-4 bg-[#e74c3c] hover:bg-red-600 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Commencer mon orientation
              </button>
              <button
                onClick={() => onPageChange('bepc')}
                className="px-8 py-4 bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#2c3e50] font-semibold rounded-lg transition-all duration-300"
              >
                Explorer les établissements
              </button>
            </div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 opacity-20">
          <GraduationCap className="h-32 w-32 text-white" />
        </div>
        <div className="absolute bottom-20 right-10 opacity-20">
          <School className="h-24 w-24 text-white" />
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16 text-[#2c3e50]">
            Découvrez nos services
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-l-4 border-[#3498db]"
                >
                  <div className={`inline-flex items-center justify-center p-3 rounded-lg mb-4 ${feature.color}`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-[#2c3e50]">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {feature.description}
                  </p>
                  <button
                    onClick={feature.action}
                    className="w-full px-4 py-2 bg-[#3498db] hover:bg-blue-600 text-white font-medium rounded-lg transition-colors"
                  >
                    Découvrir
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-[#34495e] py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center text-white">
                  <div className="inline-flex items-center justify-center p-4 bg-[#3498db] rounded-full mb-4">
                    <Icon className="h-8 w-8" />
                  </div>
                  <div className="text-3xl font-bold mb-2">{stat.value}</div>
                  <div className="text-gray-300">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-[#f8f9fa] py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4 text-[#2c3e50]">
            Prêt à définir votre avenir ?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Rejoignez des milliers d'étudiants qui ont trouvé leur voie grâce à Futuris
          </p>
          <button
            onClick={() => currentUser ? onPageChange('analyze') : onPageChange('auth')}
            className="px-8 py-4 bg-[#e74c3c] hover:bg-red-600 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            {currentUser ? 'Commencer l\'analyse' : 'S\'inscrire maintenant'}
          </button>
        </div>
      </div>
    </div>
  );
}