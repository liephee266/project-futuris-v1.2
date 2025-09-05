import React, { useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../database/sqlite-simulator';
import { History, Award, MessageCircle, User, Calendar, TrendingUp } from 'lucide-react';

interface HistoryPageProps {
  onPageChange: (page: string) => void;
}

export function HistoryPage({ onPageChange }: HistoryPageProps) {
  const { currentUser } = useAuth();

  const { analyses, historique } = useMemo(() => {
    if (!currentUser) return { analyses: [], historique: [] };
    
    const analyses = db.getAnalyses(currentUser.id);
    const historique = db.getHistorique(currentUser.id);
    
    return { 
      analyses: analyses.sort((a, b) => new Date(b.date_analyse).getTime() - new Date(a.date_analyse).getTime()),
      historique: historique.sort((a, b) => new Date(b.date_action).getTime() - new Date(a.date_action).getTime())
    };
  }, [currentUser]);

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <History className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">Connexion requise</h2>
          <p className="text-gray-600 mb-6">
            Connectez-vous pour voir votre historique d'activités
          </p>
          <button
            onClick={() => onPageChange('auth')}
            className="px-6 py-3 bg-[#3498db] text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Se connecter
          </button>
        </div>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getActivityIcon = (action: string) => {
    if (action.includes('Analyse')) return Award;
    if (action.includes('chatbot') || action.includes('Question')) return MessageCircle;
    if (action.includes('profil')) return User;
    return History;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <div className="flex items-center space-x-4 mb-4">
              <History className="h-8 w-8 text-[#3498db]" />
              <h1 className="text-3xl font-bold text-[#2c3e50]">Mon Historique</h1>
            </div>
            <p className="text-gray-600">
              Retrouvez toutes vos analyses d'orientation et activités sur la plateforme
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Analyses */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                <div className="flex items-center space-x-3 mb-6">
                  <Award className="h-6 w-6 text-[#e74c3c]" />
                  <h2 className="text-xl font-semibold text-[#2c3e50]">
                    Analyses d'orientation ({analyses.length})
                  </h2>
                </div>

                {analyses.length > 0 ? (
                  <div className="space-y-4">
                    {analyses.map(analyse => {
                      const results = JSON.parse(analyse.resultats);
                      return (
                        <div key={analyse.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center space-x-2">
                              <span className={`px-2 py-1 text-xs font-medium rounded ${
                                analyse.niveau_etude === 'BAC' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                              }`}>
                                {analyse.niveau_etude}
                              </span>
                              <span className="text-sm text-gray-500">
                                Moyenne: {analyse.moyenne_generale}/20
                              </span>
                            </div>
                            <span className="text-xs text-gray-400">
                              {formatDate(analyse.date_analyse)}
                            </span>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                            <div>
                              <h4 className="text-sm font-medium text-gray-700 mb-1">Points forts</h4>
                              <div className="flex flex-wrap gap-1">
                                {results.forces?.slice(0, 3).map((force: string, index: number) => (
                                  <span key={index} className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded">
                                    {force}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div>
                              <h4 className="text-sm font-medium text-gray-700 mb-1">Recommandations</h4>
                              <div className="space-y-1">
                                {results.recommendations?.slice(0, 2).map((rec: any, index: number) => (
                                  <div key={index} className="text-xs text-gray-600">
                                    {rec.filiere} ({rec.score}%)
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>

                          <button className="w-full px-4 py-2 bg-[#3498db] hover:bg-blue-600 text-white text-sm rounded transition-colors">
                            Voir les détails complets
                          </button>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Award className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500 mb-4">Aucune analyse réalisée</p>
                    <button
                      onClick={() => onPageChange('analyze')}
                      className="px-4 py-2 bg-[#e74c3c] hover:bg-red-600 text-white rounded-lg transition-colors"
                    >
                      Commencer une analyse
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Activités récentes */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center space-x-3 mb-6">
                  <TrendingUp className="h-6 w-6 text-[#f39c12]" />
                  <h2 className="text-lg font-semibold text-[#2c3e50]">
                    Activités récentes
                  </h2>
                </div>

                {historique.length > 0 ? (
                  <div className="space-y-3">
                    {historique.slice(0, 10).map(activity => {
                      const Icon = getActivityIcon(activity.action);
                      return (
                        <div key={activity.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                          <div className="flex-shrink-0 w-8 h-8 bg-[#3498db] bg-opacity-10 rounded-full flex items-center justify-center">
                            <Icon className="h-4 w-4 text-[#3498db]" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-[#2c3e50] truncate">
                              {activity.action}
                            </p>
                            {activity.description && (
                              <p className="text-xs text-gray-500 mt-1 truncate">
                                {activity.description}
                              </p>
                            )}
                            <p className="text-xs text-gray-400 mt-1">
                              {formatDate(activity.date_action)}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-6">
                    <History className="h-8 w-8 text-gray-300 mx-auto mb-2" />
                    <p className="text-sm text-gray-500">Aucune activité</p>
                  </div>
                )}
              </div>

              {/* Statistiques */}
              <div className="bg-gradient-to-br from-[#3498db] to-[#2c3e50] rounded-lg p-6 mt-6 text-white">
                <h3 className="text-lg font-semibold mb-4">Vos statistiques</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-blue-100">Analyses réalisées</span>
                    <span className="font-semibold">{analyses.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-100">Activités total</span>
                    <span className="font-semibold">{historique.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-100">Membre depuis</span>
                    <span className="font-semibold">
                      {formatDate(currentUser.date_creation).split(' ')[0]}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}