import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../database/sqlite-simulator';
import { Brain, User, BookOpen, Target, Award, ChevronRight, ChevronLeft } from 'lucide-react';

interface AnalyzePageProps {
  onPageChange: (page: string) => void;
}

interface AnalyzeData {
  niveau_etude: 'BEPC' | 'BAC';
  moyenne_generale: number;
  matieres: Record<string, number>;
  interets: string[];
  objectifs: string[];
}

export function AnalyzePage({ onPageChange }: AnalyzePageProps) {
  const { currentUser } = useAuth();
  const [step, setStep] = useState(1);
  const [analyzeData, setAnalyzeData] = useState<AnalyzeData>({
    niveau_etude: 'BAC',
    moyenne_generale: 12,
    matieres: {},
    interets: [],
    objectifs: []
  });
  const [results, setResults] = useState<any>(null);

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Brain className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">Connexion requise</h2>
          <p className="text-gray-600 mb-6">
            Connectez-vous pour accéder à l'analyse personnalisée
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

  const matieresOptions = {
    BEPC: ['Français', 'Mathématiques', 'Histoire-Géographie', 'Anglais', 'Sciences Physiques', 'SVT'],
    BAC: ['Français', 'Mathématiques', 'Physique-Chimie', 'SVT', 'Histoire-Géographie', 'Anglais', 'Philosophie']
  };

  const interetsOptions = [
    'Sciences et Technologies', 'Médecine et Santé', 'Droit et Justice', 
    'Économie et Finance', 'Arts et Culture', 'Enseignement', 
    'Management et Entreprenariat', 'Communication', 'Agriculture', 'Ingénierie'
  ];

  const objectifsOptions = [
    'Travailler dans la fonction publique', 'Créer ma propre entreprise',
    'Travailler à l\'international', 'Devenir enseignant', 'Exercer en libéral',
    'Travailler dans une grande entreprise', 'Faire de la recherche', 'Aider les autres'
  ];

  const analyzeProfile = () => {
    // Algorithme de recommandation simplifié
    const { niveau_etude, moyenne_generale, matieres, interets, objectifs } = analyzeData;
    
    let recommendations = [];
    let scores: Record<string, number> = {};

    // Calcul des scores basé sur les matières fortes
    const matiereScores = Object.entries(matieres);
    const strongSubjects = matiereScores.filter(([_, score]) => score >= 14);
    
    // Recommandations basées sur les matières fortes et intérêts
    if (strongSubjects.some(([matiere]) => ['Mathématiques', 'Physique-Chimie'].includes(matiere))) {
      if (interets.includes('Sciences et Technologies')) {
        scores['Informatique'] = 90;
        scores['Ingénierie'] = 85;
      }
      if (interets.includes('Médecine et Santé')) {
        scores['Médecine'] = 88;
        scores['Pharmacie'] = 82;
      }
    }

    if (strongSubjects.some(([matiere]) => ['SVT'].includes(matiere))) {
      if (interets.includes('Médecine et Santé')) {
        scores['Médecine'] = 95;
        scores['Pharmacie'] = 88;
      }
    }

    if (strongSubjects.some(([matiere]) => ['Français', 'Histoire-Géographie'].includes(matiere))) {
      if (interets.includes('Droit et Justice')) {
        scores['Droit'] = 85;
      }
      if (interets.includes('Enseignement')) {
        scores['Lettres modernes'] = 80;
      }
    }

    if (interets.includes('Économie et Finance') || interets.includes('Management et Entreprenariat')) {
      scores['Économie'] = 78;
      scores['Gestion'] = 82;
    }

    // Génération des recommandations finales
    const sortedScores = Object.entries(scores)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 5);

    const etablissements = db.getEtablissements();
    const filieres = db.getFilieres();

    recommendations = sortedScores.map(([filiere, score]) => {
      const filiereData = filieres.find(f => f.nom.toLowerCase().includes(filiere.toLowerCase()));
      const etablissement = filiereData ? etablissements.find(e => e.id === filiereData.etablissement_id) : null;
      
      return {
        filiere,
        score: Math.round(score),
        etablissement: etablissement?.nom || 'Université Marien Ngouabi',
        description: `Formation recommandée en ${filiere} basée sur vos performances et intérêts`
      };
    });

    const analysisResults = {
      niveau_etude,
      moyenne_generale,
      forces: strongSubjects.map(([matiere]) => matiere),
      faiblesses: matiereScores.filter(([_, score]) => score < 10).map(([matiere]) => matiere),
      recommendations,
      conseils: [
        'Concentrez-vous sur vos matières fortes pour maximiser vos chances',
        'Considérez des formations qui correspondent à vos intérêts personnels',
        'N\'hésitez pas à rencontrer des professionnels du domaine qui vous intéresse'
      ]
    };

    // Sauvegarde de l'analyse
    db.createAnalyse({
      utilisateur_id: currentUser.id,
      niveau_etude,
      moyenne_generale,
      matieres: JSON.stringify(matieres),
      interets: JSON.stringify(interets),
      objectifs: JSON.stringify(objectifs),
      resultats: JSON.stringify(analysisResults)
    });

    db.addHistorique(currentUser.id, 'Analyse personnalisée', 'Nouvelle analyse d\'orientation réalisée');
    setResults(analysisResults);
  };

  if (results) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
              <div className="text-center mb-8">
                <Award className="h-16 w-16 text-[#f39c12] mx-auto mb-4" />
                <h1 className="text-3xl font-bold text-[#2c3e50] mb-4">
                  Résultats de votre analyse
                </h1>
                <p className="text-gray-600">
                  Voici vos recommandations personnalisées d'orientation
                </p>
              </div>

              {/* Aperçu du profil */}
              <div className="bg-[#f8f9fa] rounded-lg p-6 mb-8">
                <h3 className="text-lg font-semibold mb-4 text-[#2c3e50]">Votre profil</h3>
                <div className="grid md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Niveau:</span> {results.niveau_etude}
                  </div>
                  <div>
                    <span className="font-medium">Moyenne générale:</span> {results.moyenne_generale}/20
                  </div>
                  <div>
                    <span className="font-medium">Matières fortes:</span> {results.forces.join(', ') || 'Aucune identifiée'}
                  </div>
                </div>
              </div>

              {/* Recommandations */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-6 text-[#2c3e50]">Recommandations d'orientation</h3>
                <div className="space-y-4">
                  {results.recommendations.map((rec: any, index: number) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-lg font-semibold text-[#2c3e50]">{rec.filiere}</h4>
                        <div className="flex items-center gap-2">
                          <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                            rec.score >= 85 ? 'bg-green-100 text-green-800' :
                            rec.score >= 70 ? 'bg-yellow-100 text-yellow-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {rec.score}% compatible
                          </div>
                        </div>
                      </div>
                      <p className="text-gray-600 mb-2">{rec.description}</p>
                      <p className="text-sm text-[#3498db]">
                        <span className="font-medium">Établissement suggéré:</span> {rec.etablissement}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Conseils */}
              <div className="bg-[#e8f5e8] rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-4 text-[#2c3e50]">Conseils personnalisés</h3>
                <ul className="space-y-2">
                  {results.conseils.map((conseil: string, index: number) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <ChevronRight className="h-4 w-4 text-[#27ae60] mt-0.5 flex-shrink-0" />
                      <span>{conseil}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex justify-center gap-4 mt-8">
                <button
                  onClick={() => {
                    setStep(1);
                    setResults(null);
                  }}
                  className="px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white rounded-lg transition-colors"
                >
                  Nouvelle analyse
                </button>
                <button
                  onClick={() => onPageChange('history')}
                  className="px-6 py-3 bg-[#3498db] hover:bg-blue-600 text-white rounded-lg transition-colors"
                >
                  Voir l'historique
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-2xl font-bold text-[#2c3e50]">Analyse Personnalisée</h1>
              <span className="text-sm text-gray-600">Étape {step}/3</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-[#3498db] h-2 rounded-full transition-all duration-300" 
                style={{ width: `${(step / 3) * 100}%` }}
              />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            {step === 1 && (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <User className="h-8 w-8 text-[#3498db]" />
                  <h2 className="text-xl font-semibold">Informations de base</h2>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Quel est votre niveau d'étude actuel ?
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                      {(['BEPC', 'BAC'] as const).map(niveau => (
                        <button
                          key={niveau}
                          onClick={() => setAnalyzeData(prev => ({ ...prev, niveau_etude: niveau }))}
                          className={`p-4 border-2 rounded-lg font-medium transition-colors ${
                            analyzeData.niveau_etude === niveau
                              ? 'border-[#3498db] bg-blue-50 text-[#3498db]'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          {niveau}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Quelle est votre moyenne générale approximative ?
                    </label>
                    <div className="flex items-center gap-4">
                      <input
                        type="range"
                        min="0"
                        max="20"
                        step="0.5"
                        value={analyzeData.moyenne_generale}
                        onChange={(e) => setAnalyzeData(prev => ({ 
                          ...prev, 
                          moyenne_generale: parseFloat(e.target.value) 
                        }))}
                        className="flex-1"
                      />
                      <span className="text-lg font-semibold text-[#3498db] min-w-[3rem]">
                        {analyzeData.moyenne_generale}/20
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <BookOpen className="h-8 w-8 text-[#3498db]" />
                  <h2 className="text-xl font-semibold">Vos performances scolaires</h2>
                </div>

                <p className="text-gray-600 mb-6">
                  Indiquez vos notes approximatives dans les matières principales :
                </p>

                <div className="space-y-4">
                  {matieresOptions[analyzeData.niveau_etude].map(matiere => (
                    <div key={matiere} className="flex items-center justify-between p-4 border rounded-lg">
                      <span className="font-medium">{matiere}</span>
                      <div className="flex items-center gap-4">
                        <input
                          type="range"
                          min="0"
                          max="20"
                          step="0.5"
                          value={analyzeData.matieres[matiere] || 10}
                          onChange={(e) => setAnalyzeData(prev => ({
                            ...prev,
                            matieres: {
                              ...prev.matieres,
                              [matiere]: parseFloat(e.target.value)
                            }
                          }))}
                          className="w-32"
                        />
                        <span className="text-sm font-semibold min-w-[3rem]">
                          {analyzeData.matieres[matiere] || 10}/20
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <Target className="h-8 w-8 text-[#3498db]" />
                  <h2 className="text-xl font-semibold">Vos intérêts et objectifs</h2>
                </div>

                <div className="space-y-8">
                  <div>
                    <h3 className="font-medium mb-4">Quels domaines vous intéressent le plus ?</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {interetsOptions.map(interet => (
                        <button
                          key={interet}
                          onClick={() => {
                            setAnalyzeData(prev => ({
                              ...prev,
                              interets: prev.interets.includes(interet)
                                ? prev.interets.filter(i => i !== interet)
                                : [...prev.interets, interet]
                            }));
                          }}
                          className={`p-3 text-left border rounded-lg transition-colors ${
                            analyzeData.interets.includes(interet)
                              ? 'border-[#3498db] bg-blue-50 text-[#3498db]'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          {interet}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium mb-4">Quels sont vos objectifs professionnels ?</h3>
                    <div className="space-y-2">
                      {objectifsOptions.map(objectif => (
                        <button
                          key={objectif}
                          onClick={() => {
                            setAnalyzeData(prev => ({
                              ...prev,
                              objectifs: prev.objectifs.includes(objectif)
                                ? prev.objectifs.filter(o => o !== objectif)
                                : [...prev.objectifs, objectif]
                            }));
                          }}
                          className={`w-full p-3 text-left border rounded-lg transition-colors ${
                            analyzeData.objectifs.includes(objectif)
                              ? 'border-[#3498db] bg-blue-50 text-[#3498db]'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          {objectif}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between mt-8">
              <button
                onClick={() => step > 1 && setStep(step - 1)}
                disabled={step === 1}
                className="flex items-center gap-2 px-6 py-3 bg-gray-500 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
                Précédent
              </button>

              {step < 3 ? (
                <button
                  onClick={() => setStep(step + 1)}
                  className="flex items-center gap-2 px-6 py-3 bg-[#3498db] hover:bg-blue-600 text-white rounded-lg transition-colors"
                >
                  Suivant
                  <ChevronRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  onClick={analyzeProfile}
                  className="px-8 py-3 bg-[#e74c3c] hover:bg-red-600 text-white font-semibold rounded-lg transition-colors"
                >
                  Analyser mon profil
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}