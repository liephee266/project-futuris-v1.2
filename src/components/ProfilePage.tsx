import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, MapPin, Phone, Calendar, Edit, Save, X } from 'lucide-react';

interface ProfilePageProps {
  onPageChange: (page: string) => void;
}

export function ProfilePage({ onPageChange }: ProfilePageProps) {
  const { currentUser, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    prenom: currentUser?.prenom || '',
    nom: currentUser?.nom || '',
    email: currentUser?.email || '',
    ville: currentUser?.ville || '',
    telephone: currentUser?.telephone || '',
    date_naissance: currentUser?.date_naissance || '',
    biographie: currentUser?.biographie || ''
  });

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <User className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">Connexion requise</h2>
          <p className="text-gray-600 mb-6">
            Connectez-vous pour accéder à votre profil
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

  const villes = ['Brazzaville', 'Pointe-Noire', 'Dolisie', 'Owando', 'Autre'];

  const handleSave = () => {
    updateProfile(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({
      prenom: currentUser.prenom || '',
      nom: currentUser.nom || '',
      email: currentUser.email || '',
      ville: currentUser.ville || '',
      telephone: currentUser.telephone || '',
      date_naissance: currentUser.date_naissance || '',
      biographie: currentUser.biographie || ''
    });
    setIsEditing(false);
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'Non renseigné';
    return new Date(dateString).toLocaleDateString('fr-FR');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-[#2c3e50] to-[#3498db] px-8 py-12">
              <div className="flex items-center space-x-4">
                <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                  <User className="h-10 w-10 text-white" />
                </div>
                <div className="text-white">
                  <h1 className="text-2xl font-bold">
                    {currentUser.prenom} {currentUser.nom}
                  </h1>
                  <p className="text-blue-100">
                    Membre depuis {formatDate(currentUser.date_creation)}
                  </p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-8">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-xl font-semibold text-[#2c3e50]">Informations personnelles</h2>
                {!isEditing ? (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="flex items-center space-x-2 px-4 py-2 bg-[#3498db] hover:bg-blue-600 text-white rounded-lg transition-colors"
                  >
                    <Edit className="h-4 w-4" />
                    <span>Modifier</span>
                  </button>
                ) : (
                  <div className="flex space-x-2">
                    <button
                      onClick={handleSave}
                      className="flex items-center space-x-2 px-4 py-2 bg-[#27ae60] hover:bg-green-600 text-white rounded-lg transition-colors"
                    >
                      <Save className="h-4 w-4" />
                      <span>Sauvegarder</span>
                    </button>
                    <button
                      onClick={handleCancel}
                      className="flex items-center space-x-2 px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg transition-colors"
                    >
                      <X className="h-4 w-4" />
                      <span>Annuler</span>
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Prénom
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={formData.prenom}
                        onChange={(e) => setFormData(prev => ({ ...prev, prenom: e.target.value }))}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3498db] focus:border-transparent"
                      />
                    ) : (
                      <div className="flex items-center space-x-3 py-2">
                        <User className="h-5 w-5 text-gray-400" />
                        <span>{currentUser.prenom}</span>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nom
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={formData.nom}
                        onChange={(e) => setFormData(prev => ({ ...prev, nom: e.target.value }))}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3498db] focus:border-transparent"
                      />
                    ) : (
                      <div className="flex items-center space-x-3 py-2">
                        <User className="h-5 w-5 text-gray-400" />
                        <span>{currentUser.nom}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Adresse email
                  </label>
                  {isEditing ? (
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3498db] focus:border-transparent"
                    />
                  ) : (
                    <div className="flex items-center space-x-3 py-2">
                      <Mail className="h-5 w-5 text-gray-400" />
                      <span>{currentUser.email}</span>
                    </div>
                  )}
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Ville
                    </label>
                    {isEditing ? (
                      <select
                        value={formData.ville}
                        onChange={(e) => setFormData(prev => ({ ...prev, ville: e.target.value }))}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3498db] focus:border-transparent"
                      >
                        <option value="">Sélectionner une ville</option>
                        {villes.map(ville => (
                          <option key={ville} value={ville}>{ville}</option>
                        ))}
                      </select>
                    ) : (
                      <div className="flex items-center space-x-3 py-2">
                        <MapPin className="h-5 w-5 text-gray-400" />
                        <span>{currentUser.ville || 'Non renseigné'}</span>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Téléphone
                    </label>
                    {isEditing ? (
                      <input
                        type="tel"
                        value={formData.telephone}
                        onChange={(e) => setFormData(prev => ({ ...prev, telephone: e.target.value }))}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3498db] focus:border-transparent"
                      />
                    ) : (
                      <div className="flex items-center space-x-3 py-2">
                        <Phone className="h-5 w-5 text-gray-400" />
                        <span>{currentUser.telephone || 'Non renseigné'}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date de naissance
                  </label>
                  {isEditing ? (
                    <input
                      type="date"
                      value={formData.date_naissance}
                      onChange={(e) => setFormData(prev => ({ ...prev, date_naissance: e.target.value }))}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3498db] focus:border-transparent"
                    />
                  ) : (
                    <div className="flex items-center space-x-3 py-2">
                      <Calendar className="h-5 w-5 text-gray-400" />
                      <span>{formatDate(currentUser.date_naissance)}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Biographie
                  </label>
                  {isEditing ? (
                    <textarea
                      value={formData.biographie}
                      onChange={(e) => setFormData(prev => ({ ...prev, biographie: e.target.value }))}
                      rows={4}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3498db] focus:border-transparent"
                      placeholder="Parlez-nous de vous, vos objectifs, vos passions..."
                    />
                  ) : (
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-gray-600">
                        {currentUser.biographie || 'Aucune biographie renseignée'}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => onPageChange('analyze')}
                    className="px-6 py-3 bg-[#e74c3c] hover:bg-red-600 text-white font-medium rounded-lg transition-colors"
                  >
                    Faire une nouvelle analyse
                  </button>
                  <button
                    onClick={() => onPageChange('history')}
                    className="px-6 py-3 bg-[#3498db] hover:bg-blue-600 text-white font-medium rounded-lg transition-colors"
                  >
                    Voir mon historique
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}