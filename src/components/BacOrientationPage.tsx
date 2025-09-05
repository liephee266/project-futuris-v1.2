import React, { useState, useMemo } from 'react';
import { db } from '../database/sqlite-simulator';
import { GraduationCap, MapPin, Phone, Search, Filter, ExternalLink, BookOpen, X, Mail, Globe } from 'lucide-react';

interface BacOrientationPageProps {
  onPageChange: (page: string) => void;
}

export function BacOrientationPage({ onPageChange }: BacOrientationPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedVille, setSelectedVille] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedDomaine, setSelectedDomaine] = useState('');
  const [selectedEtablissement, setSelectedEtablissement] = useState<any>(null);

  const etablissements = useMemo(() => {
    return db.getEtablissements({ niveau: 'Universite' });
  }, []);

  const filieres = useMemo(() => {
    return db.getFilieres();
  }, []);

  const filteredEtablissements = useMemo(() => {
    return etablissements.filter(etablissement => {
      const matchesSearch = etablissement.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           etablissement.ville.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesVille = !selectedVille || etablissement.ville === selectedVille;
      const matchesType = !selectedType || etablissement.type === selectedType;
      
      let matchesDomaine = true;
      if (selectedDomaine) {
        const etablissementFilieres = filieres.filter(f => f.etablissement_id === etablissement.id);
        matchesDomaine = etablissementFilieres.some(f => f.domaine === selectedDomaine);
      }
      
      return matchesSearch && matchesVille && matchesType && matchesDomaine;
    });
  }, [etablissements, filieres, searchTerm, selectedVille, selectedType, selectedDomaine]);

  const villes = [...new Set(etablissements.map(e => e.ville))];
  const domaines = [...new Set(filieres.map(f => f.domaine).filter(d => d))];

  const getFilieresForEtablissement = (etablissementId: number) => {
    return filieres.filter(f => f.etablissement_id === etablissementId);
  };

  const openModal = (etablissement: any) => {
    const etablissementFilieres = getFilieresForEtablissement(etablissement.id);
    setSelectedEtablissement({ ...etablissement, filieres: etablissementFilieres });
  };

  const closeModal = () => {
    setSelectedEtablissement(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#2c3e50] to-[#3498db] text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <GraduationCap className="h-16 w-16 mx-auto mb-4 text-[#f39c12]" />
          <h1 className="text-4xl font-bold mb-4">Orientation BAC</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Explorez les universités et filières du Congo-Brazzaville pour construire votre avenir professionnel
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Filtres */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="h-5 w-5 text-[#3498db]" />
            <h2 className="text-lg font-semibold">Filtres de recherche</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Rechercher une université..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3498db] focus:border-transparent"
              />
            </div>
            
            <select
              value={selectedVille}
              onChange={(e) => setSelectedVille(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3498db] focus:border-transparent"
            >
              <option value="">Toutes les villes</option>
              {villes.map(ville => (
                <option key={ville} value={ville}>{ville}</option>
              ))}
            </select>
            
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3498db] focus:border-transparent"
            >
              <option value="">Tous les types</option>
              <option value="Public">Public</option>
              <option value="Privé">Privé</option>
            </select>

            <select
              value={selectedDomaine}
              onChange={(e) => setSelectedDomaine(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3498db] focus:border-transparent"
            >
              <option value="">Tous les domaines</option>
              {domaines.map(domaine => (
                <option key={domaine} value={domaine}>{domaine}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Résultats */}
        <div className="mb-6">
          <p className="text-gray-600">
            {filteredEtablissements.length} université(s) trouvée(s)
          </p>
        </div>

        <div className="grid gap-8">
          {filteredEtablissements.map(etablissement => {
            const etablissementFilieres = getFilieresForEtablissement(etablissement.id);
            
            return (
              <div key={etablissement.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <GraduationCap className="h-6 w-6 text-[#3498db]" />
                        <h3 className="text-xl font-semibold text-[#2c3e50]">
                          {etablissement.nom}
                        </h3>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          etablissement.type === 'Public' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {etablissement.type}
                        </span>
                      </div>

                      {etablissement.description && (
                        <p className="text-gray-600 mb-4">{etablissement.description}</p>
                      )}

                      <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
                        {etablissement.adresse && (
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            <span>{etablissement.adresse}, {etablissement.ville}</span>
                          </div>
                        )}
                        {etablissement.telephone && (
                          <div className="flex items-center gap-1">
                            <Phone className="h-4 w-4" />
                            <span>{etablissement.telephone}</span>
                          </div>
                        )}
                      </div>

                      {etablissementFilieres.length > 0 && (
                        <div>
                          <div className="flex items-center gap-2 mb-3">
                            <BookOpen className="h-5 w-5 text-[#3498db]" />
                            <h4 className="font-semibold text-[#2c3e50]">Filières disponibles</h4>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {etablissementFilieres.map(filiere => (
                              <div key={filiere.id} className="bg-gray-50 rounded-lg p-3">
                                <h5 className="font-medium text-[#2c3e50]">{filiere.nom}</h5>
                                {filiere.domaine && (
                                  <span className="text-xs text-gray-500 bg-gray-200 px-2 py-1 rounded mt-1 inline-block">
                                    {filiere.domaine}
                                  </span>
                                )}
                                {filiere.description && (
                                  <p className="text-sm text-gray-600 mt-1">{filiere.description}</p>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="lg:w-48 flex flex-row lg:flex-col gap-2">
                      {etablissement.site_web && (
                        <a
                          href={etablissement.site_web}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2 px-4 py-2 bg-[#3498db] text-white rounded-lg hover:bg-blue-600 transition-colors text-sm"
                        >
                          <ExternalLink className="h-4 w-4" />
                          Site web
                        </a>
                      )}
                      <button 
                        onClick={() => openModal(etablissement)}
                        className="flex items-center justify-center px-4 py-2 border border-[#3498db] text-[#3498db] rounded-lg hover:bg-[#3498db] hover:text-white transition-colors text-sm"
                      >
                        Plus d'infos
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredEtablissements.length === 0 && (
          <div className="text-center py-12">
            <GraduationCap className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-600 mb-2">
              Aucune université trouvée
            </h3>
            <p className="text-gray-500">
              Essayez de modifier vos critères de recherche
            </p>
          </div>
        )}

        {/* CTA */}
        <div className="mt-12 bg-gradient-to-r from-[#3498db] to-[#2c3e50] rounded-lg p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">
            Trouvez votre voie idéale
          </h3>
          <p className="mb-6">
            Utilisez notre système d'analyse personnalisée pour découvrir les filières qui correspondent à vos compétences
          </p>
          <button
            onClick={() => onPageChange('analyze')}
            className="px-8 py-3 bg-[#e74c3c] hover:bg-red-600 text-white font-semibold rounded-lg transition-colors"
          >
            Analyser mon profil
          </button>
        </div>
      </div>

      {/* Modal */}
      {selectedEtablissement && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <GraduationCap className="h-8 w-8 text-[#3498db]" />
                  <h2 className="text-2xl font-bold text-[#2c3e50]">
                    {selectedEtablissement.nom}
                  </h2>
                </div>
                <button
                  onClick={closeModal}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="h-6 w-6 text-gray-500" />
                </button>
              </div>

              <div className="grid lg:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="flex items-center gap-2">
                    <span className={`px-4 py-2 rounded-full text-sm font-medium ${
                      selectedEtablissement.type === 'Public' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      Établissement {selectedEtablissement.type}
                    </span>
                    <span className="px-4 py-2 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">
                      {selectedEtablissement.niveau}
                    </span>
                  </div>

                  {selectedEtablissement.description && (
                    <div>
                      <h3 className="text-lg font-semibold text-[#2c3e50] mb-2">Description</h3>
                      <p className="text-gray-600">{selectedEtablissement.description}</p>
                    </div>
                  )}

                  <div>
                    <h3 className="text-lg font-semibold text-[#2c3e50] mb-3">Informations de contact</h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <MapPin className="h-5 w-5 text-[#3498db]" />
                        <div>
                          <p className="font-medium">Adresse</p>
                          <p className="text-gray-600">
                            {selectedEtablissement.adresse || 'Non renseignée'}, {selectedEtablissement.ville}
                          </p>
                        </div>
                      </div>
                      
                      {selectedEtablissement.telephone && (
                        <div className="flex items-center gap-3">
                          <Phone className="h-5 w-5 text-[#3498db]" />
                          <div>
                            <p className="font-medium">Téléphone</p>
                            <p className="text-gray-600">{selectedEtablissement.telephone}</p>
                          </div>
                        </div>
                      )}
                      
                      {selectedEtablissement.email && (
                        <div className="flex items-center gap-3">
                          <Mail className="h-5 w-5 text-[#3498db]" />
                          <div>
                            <p className="font-medium">Email</p>
                            <p className="text-gray-600">{selectedEtablissement.email}</p>
                          </div>
                        </div>
                      )}
                      
                      {selectedEtablissement.site_web && (
                        <div className="flex items-center gap-3">
                          <Globe className="h-5 w-5 text-[#3498db]" />
                          <div>
                            <p className="font-medium">Site web</p>
                            <a 
                              href={selectedEtablissement.site_web}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#3498db] hover:underline"
                            >
                              {selectedEtablissement.site_web}
                            </a>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  {selectedEtablissement.filieres && selectedEtablissement.filieres.length > 0 && (
                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <BookOpen className="h-6 w-6 text-[#3498db]" />
                        <h3 className="text-lg font-semibold text-[#2c3e50]">
                          Filières disponibles ({selectedEtablissement.filieres.length})
                        </h3>
                      </div>
                      <div className="space-y-3 max-h-96 overflow-y-auto">
                        {selectedEtablissement.filieres.map((filiere: any) => (
                          <div key={filiere.id} className="bg-gray-50 rounded-lg p-4 border-l-4 border-[#3498db]">
                            <h4 className="font-semibold text-[#2c3e50] mb-1">{filiere.nom}</h4>
                            {filiere.domaine && (
                              <span className="text-xs text-gray-500 bg-gray-200 px-2 py-1 rounded mb-2 inline-block">
                                {filiere.domaine}
                              </span>
                            )}
                            {filiere.description && (
                              <p className="text-sm text-gray-600">{filiere.description}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="bg-[#f8f9fa] rounded-lg p-4">
                    <h3 className="text-lg font-semibold text-[#2c3e50] mb-2">Informations pratiques</h3>
                    <div className="grid grid-cols-1 gap-2 text-sm">
                      <div>
                        <span className="font-medium">Type:</span> {selectedEtablissement.type}
                      </div>
                      <div>
                        <span className="font-medium">Niveau:</span> {selectedEtablissement.niveau}
                      </div>
                      <div>
                        <span className="font-medium">Ville:</span> {selectedEtablissement.ville}
                      </div>
                      <div>
                        <span className="font-medium">Filières:</span> {selectedEtablissement.filieres?.length || 0} disponible(s)
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-8">
                <button
                  onClick={closeModal}
                  className="px-6 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg transition-colors"
                >
                  Fermer
                </button>
                {selectedEtablissement.site_web && (
                  <a
                    href={selectedEtablissement.site_web}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2 bg-[#3498db] hover:bg-blue-600 text-white rounded-lg transition-colors flex items-center gap-2"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Visiter le site
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}