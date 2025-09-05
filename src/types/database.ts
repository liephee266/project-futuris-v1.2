// Types pour la base de données SQLite simulée
export interface Utilisateur {
  id: number;
  prenom: string;
  nom: string;
  email: string;
  mot_de_passe: string;
  date_creation: string;
  derniere_connexion?: string;
  ville?: string;
  telephone?: string;
  date_naissance?: string;
  biographie?: string;
}

export interface Etablissement {
  id: number;
  nom: string;
  ville: string;
  type: 'Public' | 'Privé';
  niveau: 'Lycee' | 'Universite';
  adresse?: string;
  telephone?: string;
  email?: string;
  site_web?: string;
  description?: string;
}

export interface Serie {
  id: number;
  code: string;
  nom: string;
  description?: string;
  matieres_principales?: string;
  niveau: 'BEPC' | 'BAC';
}

export interface Filiere {
  id: number;
  nom: string;
  description?: string;
  domaine?: string;
  etablissement_id?: number;
}

export interface Debouche {
  id: number;
  titre: string;
  description?: string;
  categorie?: string;
  serie_id?: number;
  filiere_id?: number;
}

export interface Analyse {
  id: number;
  utilisateur_id: number;
  date_analyse: string;
  niveau_etude: 'BEPC' | 'BAC';
  moyenne_generale?: number;
  matieres: string; // JSON
  interets: string; // JSON
  objectifs: string; // JSON
  resultats: string; // JSON
}

export interface Preference {
  id: number;
  utilisateur_id: number;
  niveau_prefere?: 'BEPC' | 'BAC';
  domaines_interet?: string; // JSON
  lieux_prefere?: string; // JSON
  objectifs_carriere?: string;
  notifications: boolean;
}

export interface HistoriqueActivite {
  id: number;
  utilisateur_id: number;
  action: string;
  description?: string;
  date_action: string;
}